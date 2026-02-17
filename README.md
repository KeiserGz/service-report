# Service Report Application

A simple, responsive web application for creating professional service reports with fields for user information, date/time, service description, item details, and customer signature.

## 🌟 Available Versions

### 1. **Web Application** (Current)
Access online: https://KeiserGz.github.io/service-report/

### 2. **Progressive Web App (PWA)** - NEW!
- Install on mobile/tablet/desktop
- Works offline automatically
- App-like experience
- See [APP_VERSIONS.md](APP_VERSIONS.md) for details

### 3. **Electron Desktop App** - NEW!
- Native Windows/Mac/Linux application
- Full offline support
- Professional desktop experience
- See [APP_VERSIONS.md](APP_VERSIONS.md) for setup

### 4. **React Native Mobile App** - NEW!
- Native iOS and Android apps
- 3-tab interface: Create, View, History
- Local report storage
- One-click sharing
- See [ANDROID_IOS_SETUP.md](ANDROID_IOS_SETUP.md) for installation

## Features

- **Professional Form Interface** - Easy-to-use form to collect all necessary service report information
- **Real-time Report Generation** - Generate formatted reports instantly
- **Print Functionality** - Print reports directly from the browser
- **PDF Export** - Download reports as PDF files
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Form Validation** - Ensures all required fields are filled before generating reports
- **Auto-filled Date/Time** - Automatically sets today's date and current time
- **Professional Styling** - Modern gradient design with intuitive UI

## What's Included

- **index.html** - Main HTML structure with form and report layout
- **styles.css** - Complete styling with responsive design and print styles
- **script.js** - JavaScript functionality for form handling and report generation

## How to Use

1. **Fill out the form with:**
   - User Name
   - Date (pre-filled with today's date)
   - Time (pre-filled with current time)
   - Service Description
   - Item Details
   - Customer Signature

2. **Click "Generate Report"** to create a formatted service report

3. **From the report view:**
   - Click **Print Report** to print the document
   - Click **Download PDF** to save as PDF
   - Click **Create New Report** to fill out another report

## Features Explained

### Form Fields
- **User Name**: Name of the service technician or person filing the report
- **Date**: Date when the service was performed
- **Time**: Time when the service was performed
- **Description**: Detailed description of the service work performed
- **Item Details**: Information about the item serviced (model, serial number, condition, etc.)
- **Customer Signature**: Customer name or signature line

### Report Output
The generated report displays all information in a professional format with:
- Clear section headers
- Organized layout for easy reading
- Signature line for documentation
- Generation timestamp
- Print-friendly formatting

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers

## Getting Started

Simply open `index.html` in your web browser to start creating service reports!

```bash
# On Windows, you can double-click index.html or right-click and select "Open with" your browser
# Or use Live Server in VS Code for development
```

## File Structure

```
.
├── index.html                  # Web app main file
├── styles.css                  # Web app styles
├── script.js                   # Web app functionality
├── manifest.json               # PWA configuration
├── service-worker.js           # Offline caching
├── electron-main.js            # Electron app entry
├── package.json                # Dependencies
├── react-native/               # Mobile app (iOS/Android)
│   ├── App.tsx
│   ├── screens/
│   │   ├── ReportFormScreen.tsx
│   │   ├── ReportViewScreen.tsx
│   │   └── HistoryScreen.tsx
│   └── package.json
├── README.md                   # This file
├── APP_VERSIONS.md             # PWA & Electron guide
└── ANDROID_IOS_SETUP.md        # Mobile app guide
```

## 📱 Mobile App Setup

To build the React Native app for iOS and Android:

```bash
cd react-native
npm install
npm run android    # Run on Android device/emulator
npm run ios        # Run on iOS simulator (Mac only)
```

See [ANDROID_IOS_SETUP.md](ANDROID_IOS_SETUP.md) for:
- Full installation instructions
- Building APK/IPA for distribution
- Submitting to Google Play & App Store

### Mobile App Features:
- **Multi-tab interface** (Create, View, History)
- **Local storage** - All reports saved on device
- **Offline-first** - Works without internet
- **One-click sharing** - Share via messaging/email
- **Easy navigation** - Bottom tab bar UI

## Tips

- Use Ctrl+P to open the print dialog while viewing a report (web version)
- All dates are formatted to a readable format (e.g., February 17, 2026)
- The application works offline - no internet connection needed
- Web version: Reports stored in browser's memory during session
- Mobile app: Reports saved permanently to device storage
- Desktop app: Can save reports to local file system

## 🚀 Deployment Summary

| Version | Deploy To | Status |
|---------|-----------|--------|
| Web | GitHub Pages | ✅ Live |
| PWA | Existing web URL | ✅ Ready |
| Electron | Distribute .exe/.dmg | ✅ Ready |
| Android | Google Play Store | ✅ Ready to build |
| iOS | Apple App Store | ✅ Ready to build |

## Future Enhancements

Possible additions:
- Cloud sync for reports
- Database backend for persistent storage
- Email report directly from the app
- Multiple item details entries per report
- Image/photo upload for documentation
- Report templates customization
- Digital signature drawing (not just text)
- QR code generation for reports
- Multi-language support
