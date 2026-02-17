import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Share,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Clipboard from '@react-native-clipboard/clipboard';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },
  scrollView: {
    flex: 1,
  },
  reportContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  reportHeader: {
    borderBottomWidth: 3,
    borderBottomColor: '#667eea',
    paddingBottom: 15,
    marginBottom: 15,
  },
  reportTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  reportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  reportItem: {
    flex: 1,
  },
  reportLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  reportValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#667eea',
    marginTop: 15,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  sectionContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
  },
  signatureSection: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  signatureLine: {
    height: 2,
    backgroundColor: '#333',
    marginBottom: 10,
  },
  signatureLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },
  actionButton: {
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
  buttonExcel: {
    backgroundColor: '#207245',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextSecondary: {
    color: '#333',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default function ReportViewScreen() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLastReport();
  }, []);

  const loadLastReport = async () => {
    try {
      const lastReport = await AsyncStorage.getItem('lastReport');
      if (lastReport) {
        setReport(JSON.parse(lastReport));
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!report) return;

    const reportText = formatReportForShare();
    try {
      await Share.share({
        message: reportText,
        title: 'Service Report',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share report');
    }
  };

  const handleCopyToClipboard = async () => {
    if (!report) return;

    const reportText = formatReportForShare();
    try {
      Clipboard.setString(reportText);
      Alert.alert('Success', 'Report copied to clipboard');
    } catch (error) {
      Alert.alert('Error', 'Failed to copy report');
    }
  };

  const formatReportForShare = () => {
    if (!report) return '';

    return `SERVICE REPORT
========================================
Generated: ${report.generatedAt}

Customer/Company: ${report.customerName}
Phone: ${report.phoneNumber}
Service Type: ${report.serviceType}
Date: ${report.date}
Time: ${report.time}

SERVICE DESCRIPTION:
${report.description}

ITEM DETAILS:
${report.itemDetails}

Customer Signature: ${report.signature}`;
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  if (!report) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No report generated yet. Create one first!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.reportContainer}>
          <View style={styles.reportHeader}>
            <Text style={styles.reportTitle}>SERVICE REPORT</Text>
          </View>

          <View style={styles.reportRow}>
            <View style={styles.reportItem}>
              <Text style={styles.reportLabel}>Customer/Company</Text>
              <Text style={styles.reportValue}>{report.customerName}</Text>
            </View>
            <View style={styles.reportItem}>
              <Text style={styles.reportLabel}>Phone</Text>
              <Text style={styles.reportValue}>{report.phoneNumber}</Text>
            </View>
            <View style={styles.reportItem}>
              <Text style={styles.reportLabel}>Service Type</Text>
              <Text style={styles.reportValue}>{report.serviceType}</Text>
            </View>
          </View>

          <View style={styles.reportRow}>
            <View style={styles.reportItem}>
              <Text style={styles.reportLabel}>Date</Text>
              <Text style={styles.reportValue}>{report.date}</Text>
            </View>
            <View style={styles.reportItem}>
              <Text style={styles.reportLabel}>Time</Text>
              <Text style={styles.reportValue}>{report.time}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Service Description</Text>
          <Text style={styles.sectionContent}>{report.description}</Text>

          <Text style={styles.sectionTitle}>Item Details</Text>
          <Text style={styles.sectionContent}>{report.itemDetails}</Text>

          <View style={styles.signatureSection}>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureLabel}>Customer Signature: {report.signature}</Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionButton, styles.buttonPrimary]} onPress={handleShare}>
              <Text style={styles.buttonText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.buttonExcel]} onPress={handleCopyToClipboard}>
              <Text style={styles.buttonText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
