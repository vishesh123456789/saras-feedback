const { google } = require('googleapis');
require('dotenv').config();

const privateKey = process.env.GOOGLE_PRIVATE_KEY;
if (!privateKey) {
    throw new Error("GOOGLE_PRIVATE_KEY is missing in .env file");
}

const auth = new google.auth.GoogleAuth({
    credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        // Crucial Fix: Replaces text "\n" with actual newlines
        private_key: privateKey.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

module.exports = sheets;