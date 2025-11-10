/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// NOTE: The v2 setup (setGlobalOptions) is not compatible with v1 functions.
// We are using the v1 functions.https.onRequest, so the v2 imports/setup are commented out
// or irrelevant for this specific function handler.

const functions = require('firebase-functions');
const { google } = require('googleapis');
const nodemailer = require('nodemailer');
// const {setGlobalOptions} = require("firebase-functions");
// setGlobalOptions({ maxInstances: 10 });

// --- 1. CONFIGURATION ---
const SPREADSHEET_ID = '1Jn5vnlubstb1qBx1eT5zqB7l6dJ5IJ_ArC1RSfyLzRc'; 
const EMAIL_RECIPIENT = 'jeffreyyauger@gmail.com'; 
const SHEET_RANGE = 'Sheet1!A:I'; // Assuming A:I covers all data fields + timestamp

// Configure Nodemailer for sending email (using Gmail example)
// NOTE: SECURITY RISK - Hardcoding passwords is not recommended. Use Firebase Environment Configuration or Secret Manager in production!
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'jeffreyyauger@gmail.com',
    pass: 'xxkj bvlp vysi teej', // Use App Password
  },
});

// --- 2. THE MAIN FORM HANDLER FUNCTION ---

exports.handleQuoteRequest = functions.https.onRequest(async (req, res) => {
  // CORS setup: Allows requests from any origin ('*')
  res.set('Access-Control-Allow-Origin', '*'); 

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).send('');
    return;
  }
  
  // Only allow POST requests for form submission
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  // The request body contains the data sent from the React form
  const formData = req.body;

  // Simple Input Validation - CORRECTED TO MATCH FRONTEND'S LOWERCASE NAMES
  if (!formData.email || !formData.name) { 
    return res.status(400).send('Name and Email are required.'); // This error message is returned to the frontend
  }

  // --- 3. Save to Google Sheets (The "CSV" file) ---
  try {
    const auth = new google.auth.GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const authClient = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: authClient });

    // Populate newRow with corrected lowercase field names from React form
    const newRow = [
      new Date().toISOString(), // A: Timestamp
      formData.name,           // B: Your Name
      formData.email,          // C: Email Address
      formData.phone,          // D: Phone Number
      `${formData.year} ${formData.make} ${formData.model} ${formData.trim}`, // E: Vehicle Details
      formData.service,        // F: Service Interested In
      formData.schedule,       // G: When to Schedule
      formData.message || '',  // H: Message (Optional)
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: SHEET_RANGE,
      valueInputOption: 'USER_ENTERED',
      resource: { values: [newRow] },
    });

  } catch (sheetsError) {
    // If sheets fails, we still try to send the email, but log the error
    console.error('Error writing to Google Sheets:', sheetsError);
  }
  
  // --- 4. Send Email Notification ---
  try {
    const mailOptions = {
      from: `Hyperformance Garage <${transporter.options.auth.user}>`, // Use actual sender email from transporter config
      to: EMAIL_RECIPIENT,
      subject: `New Quote Request: ${formData.make} ${formData.model}`,
      html: `
        <h2>New Quote Request Received</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
  	<p><strong>Email:</strong> ${formData.email}</p>
  	<p><strong>Phone:</strong> ${formData.phone}</p>
  	<hr>
        <h3>Vehicle Details:</h3>
        <p><strong>Vehicle:</strong> ${formData.year} ${formData.make} ${formData.model} ${formData.trim}</p>
        <p><strong>Service:</strong> ${formData.service}</p>
        <p><strong>Schedule:</strong> ${formData.schedule}</p>
        <p><strong>Message:</strong> ${formData.message || 'N/A'}</p>
        <hr>
        <p>Saved to Google Sheet ID: ${SPREADSHEET_ID}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    
    // Final success response
    return res.status(200).send('Quote request successfully processed!');

  } catch (mailError) {
    console.error('Error sending email:', mailError);
    // If email fails, the Sheets save (if successful) is preserved.
    return res.status(500).send('Form received, but the email failed to send.');
  }
});