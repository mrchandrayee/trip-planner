# TRIP - Timed Retirement Income Plan

A modern web application for comprehensive retirement financial planning.

## Overview

The Timed Retirement Income Plan (TRIP) is a professional financial planning tool designed to help advisors and clients organize retirement assets, liabilities, and create comprehensive financial strategies.

## Features

✅ **Modern Web Interface** - Clean, professional design that works on any device  
✅ **Data Persistence** - All data saved locally in your browser  
✅ **Client Management** - Track multiple clients with demographic information  
✅ **Asset Tracking** - Comprehensive asset portfolio management  
✅ **Liability Management** - Track debts and obligations  
✅ **Real-time Calculations** - Instant updates to net worth and retirement readiness  
✅ **Excel Export** - Generate comprehensive Excel reports  
✅ **Print Support** - Print-friendly reports  
✅ **No Installation Required** - Runs entirely in your web browser  
✅ **Privacy First** - All data stays on your device

## Getting Started

### Option 1: Open Directly
1. Simply open `index.html` in any modern web browser
2. That's it! The application will load with sample data

### Option 2: Local Server (Recommended for Best Performance)
1. Install Python (if not already installed)
2. Navigate to the trip-planner folder in terminal/command prompt
3. Run: `python -m http.server 8000`
4. Open your browser and go to: `http://localhost:8000`

### Option 3: VS Code Live Server
1. Open the trip-planner folder in VS Code
2. Install the "Live Server" extension
3. Right-click on `index.html` and select "Open with Live Server"

## How To Use

### 1. Client Information
- Navigate to the "Client Info" tab
- Enter primary client details (name, age, retirement year)
- Optionally add secondary client information for joint planning
- Click "Save Client Information"

### 2. Managing Assets
- Go to the "Assets" tab
- Click "+ Add Asset" button
- Fill in asset details:
  - Description (e.g., "401k Account")
  - Owner (Primary, Secondary, or Joint)  
  - Registration Type (IRA, 401k, Non-Qualified, etc.)
  - Value (in dollars)
  - Check "Available for Retirement" if applicable
- Click "Save Asset"
- Edit or delete assets using the action buttons

### 3. Managing Liabilities
- Go to the "Liabilities" tab
- Click "+ Add Liability" button
- Enter liability details:
  - Description (e.g., "Mortgage")
  - Amount (in dollars)
  - Type (optional categorization)
- Click "Save Liability"

### 4. View Reports
- Go to the "Reports" tab to see:
  - Net Worth Statement
  - Retirement Readiness Analysis
  - Comprehensive financial summary
- Use the "Export Excel" button to generate a detailed Excel report
- Use the "Print" button to print the report

### 5. Dashboard
- The Dashboard tab provides a quick overview:
  - Total Assets
  - Total Liabilities
  - Net Worth
  - Assets Available for Retirement
  - Client summary
  - Quick action buttons

## Data Management

### Saving Data
All data is automatically saved to your browser's local storage when you:
- Add, edit, or delete assets
- Add, edit, or delete liabilities
- Update client information

### Exporting Data
- **Excel Export**: Click "Export Excel" button to download a comprehensive Excel file
- **Print**: Click "Print" button or use Ctrl+P (Cmd+P on Mac)

### Clearing Data
To clear all data and start fresh:
1. Open your browser's Developer Tools (F12)
2. Go to Console tab
3. Type: `clearAllData()` and press Enter
4. Confirm the prompts

### Backing Up Data
Currently, data is stored in your browser's localStorage. To back up:
- Use the Excel export feature regularly
- Bookmark: You can export JSON backup (development feature)

## Browser Compatibility

Works best in modern browsers:
- ✅ Google Chrome (latest)
- ✅ Microsoft Edge (latest)
- ✅ Mozilla Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: Internet Explorer is NOT supported.

## Privacy & Security

- **All data stays on your device** - Nothing is sent to any server
- **No account required** - No login, no passwords
- **Privacy first** - Your financial data never leaves your computer
- **Important**: Clear browser data will delete all TRIP data

## Technical Details

### Technologies Used
- HTML5 for structure
- Modern CSS3 for styling
- Vanilla JavaScript (no frameworks)
- SheetJS library for Excel export
- Browser localStorage for data persistence

### File Structure
```
trip-planner/
├── index.html          # Main application
├── css/
│   └── styles.css      # Styling
├── js/
│   ├── app.js          # Main application logic
│   ├── data.js         # Data management & storage
│   ├── calculations.js # Financial calculations
│   └── export.js       # Excel export
└── README.md           # This file
```

## Troubleshooting

### Data Not Saving
- Check if cookies/localStorage are enabled in your browser
- Make sure you're not in private/incognito mode
- Check browser console (F12) for errors

### Excel Export Not Working
- Make sure you have a stable internet connection (for loading SheetJS library)
- Try refreshing the page
- Check browser console for errors

### Application Won't Load
- Make sure JavaScript is enabled in your browser
- Try clearing browser cache
- Check browser console for errors
- Ensure you're using a modern browser

### Can't See All Data
- Make sure you're viewing the correct tab
- Try refreshing the page
- Check if data exists by viewing Dashboard

## Support & Contact

For questions or assistance with TRIP:

**Investment Advisory Team**  
Robert S Weissbein of Lincoln Investment  
Financial Advisor

📞 954.577.1913  
✉️ Bob@CompleteFinancialWealth.com  
📍 2590 Northbrooke Plaza Dr, #301  
Naples, FL 34119

## About TRIP Methodology

### Three Time Segments
- **Short-Term** - Immediate needs and liquidity
- **Mid-Term** - Medium-range income requirements
- **Long-Term** - Future growth and legacy planning

### Five Segment Categories
- **Lifetime Income** - Guaranteed income sources
- **Fixed Income** - Stable, predictable returns
- **Balanced** - Mix of growth and stability
- **Long-Term Growth** - Equity-based investments
- **Income & Growth and Alternative** - Diversified strategies

## License

Copyright © 2025 Complete Financial Wealth. All rights reserved.

---

**Version**: 1.0.0  
**Last Updated**: December 2025  
**Compatible With**: Modern Web Browsers (Chrome, Firefox, Safari, Edge)
# trip-planner
