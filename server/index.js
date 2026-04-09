import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const createTransporter = async () => {
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        return nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }

    const testAccount = await nodemailer.createTestAccount();
    console.log('Created mock Ethereal mail account: %s', testAccount.user);
    return nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass
        }
    });
};

app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message, honeypot, adminEmails } = req.body;

        if (honeypot) {
            return res.status(400).json({ error: 'Spam detected' });
        }

        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (!adminEmails || adminEmails.length === 0) {
            return res.status(500).json({ error: 'Admin configuration error' });
        }

        const transporter = await createTransporter();

        const info = await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: adminEmails.join(', '),
            subject: `Contact Form: ${subject || 'New Message'}`,
            text: `You have received a new message from the contact form.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || 'N/A'}\nMessage:\n${message}`,
            html: `<p>You have received a new message from the contact form.</p><p><strong>Name:</strong> ${name}<br/><strong>Email:</strong> ${email}<br/><strong>Subject:</strong> ${subject || 'N/A'}</p><p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>`
        });

        console.log('Message sent: %s', info.messageId);
        if (info.messageId && !info.messageId.includes('node')) { // node indicates ethereal locally? Well the testAccount usually gets ethereal URL attached to the raw response object.
            // fallback
        }
        
        try {
            const previewUrl = nodemailer.getTestMessageUrl(info);
            if (previewUrl) {
                console.log('Preview URL: %s', previewUrl);
            }
        } catch (e) {
            // Error silently ignored for standard SMTP connections
        }
        res.status(200).json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ error: 'Failed to send email' });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
