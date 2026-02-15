const supabase = require('../config/supabase');
const sheets = require('../config/sheets');

// 1. Submit Feedback
exports.submitFeedback = async (req, res) => {
    try {
        const { name, rating, categories, comments, timestamp } = req.body;

        // A. Save to Supabase
        const { error: dbError } = await supabase
            .from('feedback')
            .insert([{ 
                name, 
                rating: parseInt(rating), 
                categories: categories, 
                comments, 
                created_at: timestamp 
            }]);

        if (dbError) throw dbError;

        // B. Save to Google Sheets
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;
        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: 'Sheet1!A:E',
            valueInputOption: 'USER_ENTERED',
            resource: {
                values: [
                    [timestamp, name, rating, categories.join(', '), comments]
                ],
            },
        });

        res.status(200).json({ message: 'Feedback saved!' });

    } catch (error) {
        console.error('Save Error:', error);
        res.status(500).json({ error: 'Failed to save data' });
    }
};

// 2. Get Data for Dashboard
exports.getFeedback = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('feedback')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        console.error('Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
};