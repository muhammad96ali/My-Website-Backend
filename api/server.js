const express = require('express')
const nodemailer = require('nodemailer')
const cors = require('cors')
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
// Test Route
app.get('/', (req, res) => {
    res.json({
        message: 'Muhammad Ali Portfolio Backend is running.'
    });
});

// Contact Route
app.post('/send', async (req, res) => {
    const {
        name,
        email,
        message
    } = req.body;

    // Validation 
    if (!name || !email || !message) {
        return res.status(400).json({
            error: 'All field are required!'
        });
    };
    // Transport
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });
    // Mail Option
    const mailOptions = {
        from: `"${name}" <${process.env.EMAIL_USER}>`,
        replyTo: email,
        to: process.env.EMAIL_USER,
        subject: `Website Contact -${name}`,
        html: `
        <h2>New Message from Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        `
    };
    // Send Mail
    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({
            message: 'Message Delivered Successfully.'
        });
    } catch (error) {
        console.error('MAIL ERROR:', error.message);
        res.status(500).json({
            error: 'Sorry, Message Could not delivered.'
        });
    }
});

// Start the Server
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on PORT ${PORT}`);
    });
}