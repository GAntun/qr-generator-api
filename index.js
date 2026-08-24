const express = require('express');
const QRCode = require('qrcode');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

/**
 * GET /generate-qr?url=https://google.com
 * Returns a PNG image
 */
app.get('/generate-qr', async (req, res) => {
    const urlString = req.query.url;

    // 1. Validation: Check if the URL parameter exists
    if (!urlString) {
        return res.status(400).json({ error: 'Missing "url" query parameter' });
    }

    try {
        const qrBuffer = await QRCode.toBuffer(urlString, {
            type: 'png',
            width: 400,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });

        res.setHeader('Content-Type', 'image/png');
        
        res.end(qrBuffer);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to generate QR code' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Test it: http://localhost:${PORT}/generate-qr?url=https://google.com`);
});