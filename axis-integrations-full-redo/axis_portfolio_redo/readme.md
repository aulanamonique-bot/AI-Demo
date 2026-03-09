# Axis Integrations — Portfolio + Lead Intake

This package is ready for Netlify drag-and-drop deploy.

## Includes
- Full portfolio landing page
- 5 embedded demo systems
- Lead intake form on the main page
- Optional Google Apps Script endpoint for saving submissions to Google Sheets

## Deploy
1. Open Netlify
2. Create a new site from drag and drop
3. Upload this folder or the zip contents

## Connect the intake form to Google Sheets
1. Create a Google Sheet
2. Open Extensions -> Apps Script
3. Paste `appsscript.gs`
4. Replace the spreadsheet ID
5. Deploy as a web app
6. Paste the web app `/exec` URL into `script.js`
