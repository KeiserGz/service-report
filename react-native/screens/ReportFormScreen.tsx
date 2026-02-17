import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },
  scrollView: {
    flex: 1,
  },
  formGroup: {
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 5,
    padding: 12,
    fontSize: 14,
    color: '#333',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 5,
    padding: 12,
    fontSize: 14,
    color: '#333',
    height: 100,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#667eea',
  },
  buttonSecondary: {
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextSecondary: {
    color: '#333',
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dateTimeGroup: {
    flex: 1,
  },
});

export default function ReportFormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    serviceType: '',
    description: '',
    itemDetails: '',
    signature: '',
  });

  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const validateForm = () => {
    const { customerName, phoneNumber, serviceType, description, itemDetails, signature } = formData;
    if (!customerName || !phoneNumber || !serviceType || !description || !itemDetails || !signature) {
      Alert.alert('Error', 'Please fill in all fields');
      return false;
    }
    return true;
  };

  const handleGenerateReport = async () => {
    if (!validateForm()) {
      return;
    }

    const reportData = {
      ...formData,
      date: date.toLocaleDateString(),
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      generatedAt: new Date().toLocaleString(),
      id: Date.now(),
    };

    try {
      // Save to local storage
      const existingReports = await AsyncStorage.getItem('reports');
      const reports = existingReports ? JSON.parse(existingReports) : [];
      reports.push(reportData);
      await AsyncStorage.setItem('reports', JSON.stringify(reports));
      await AsyncStorage.setItem('lastReport', JSON.stringify(reportData));

      Alert.alert('Success', 'Report generated successfully!', [
        {
          text: 'View Report',
          onPress: () => navigation.navigate('View'),
        },
        {
          text: 'OK',
          onPress: () => handleClearForm(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save report');
    }
  };

  const handleClearForm = () => {
    setFormData({
      customerName: '',
      phoneNumber: '',
      serviceType: '',
      description: '',
      itemDetails: '',
      signature: '',
    });
    setDate(new Date());
    setTime(new Date());
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Customer / Company</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter customer name"
            value={formData.customerName}
            onChangeText={(value) => handleInputChange('customerName', value)}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChangeText={(value) => handleInputChange('phoneNumber', value)}
            keyboardType="phone-pad"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Service Type</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Maintenance, Repair, Installation"
            value={formData.serviceType}
            onChangeText={(value) => handleInputChange('serviceType', value)}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.dateTimeRow}>
          <View style={[styles.formGroup, styles.dateTimeGroup]}>
            <Text style={styles.label}>Date</Text>
            <TouchableOpacity
              onPress={() => setShowDatePicker(true)}
              style={styles.input}
            >
              <Text>{date.toLocaleDateString()}</Text>
            </TouchableOpacity>
            {showDatePicker && (
              <DatePicker
                modal
                open={showDatePicker}
                date={date}
                onConfirm={(selectedDate) => {
                  setDate(selectedDate);
                  setShowDatePicker(false);
                }}
                onCancel={() => setShowDatePicker(false)}
              />
            )}
          </View>

          <View style={[styles.formGroup, styles.dateTimeGroup]}>
            <Text style={styles.label}>Time</Text>
            <TouchableOpacity
              onPress={() => setShowTimePicker(true)}
              style={styles.input}
            >
              <Text>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
            </TouchableOpacity>
            {showTimePicker && (
              <DatePicker
                modal
                open={showTimePicker}
                date={time}
                mode="time"
                onConfirm={(selectedTime) => {
                  setTime(selectedTime);
                  setShowTimePicker(false);
                }}
                onCancel={() => setShowTimePicker(false)}
              />
            )}
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Enter service details..."
            value={formData.description}
            onChangeText={(value) => handleInputChange('description', value)}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Item Details</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Enter item information..."
            value={formData.itemDetails}
            onChangeText={(value) => handleInputChange('itemDetails', value)}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Customer Signature</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter customer name/signature"
            value={formData.signature}
            onChangeText={(value) => handleInputChange('signature', value)}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleGenerateReport}
          >
            <Text style={styles.buttonText}>Generate Report</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={handleClearForm}
          >
            <Text style={[styles.buttonText, styles.buttonTextSecondary]}>Clear</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
