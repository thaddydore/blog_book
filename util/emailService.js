import { createTransport } from 'nodemailer';
import dotenv from 'dotenv';
import hbs from 'nodemailer-express-handlebars';
import path from 'path';

dotenv.config();

// Create the transporter first
const transporter = createTransport({
	service: 'gmail',
	auth: {
		user: process.env.EMAIL_USER || 'your@gmail.com',
		pass: process.env.EMAIL_PASSWORD, // Use environment variable for security
	},
});

// Configure handlebars
const handlebarOptions = {
	viewEngine: {
		extName: '.hbs',
		partialsDir: path.resolve('./views/'),
		defaultLayout: false,
	},
	viewPath: path.resolve('./views/'),
	extName: '.hbs',
};

transporter.use('compile', hbs(handlebarOptions));

async function sendEmail(to, subject, template, context) {
	try {
		const mailOptions = {
			from: `"Thaddydore Blog" <${process.env.EMAIL_USER || 'your@gmail.com'}>`,
			to,
			subject,
			template,
			context,
		};

		const info = await transporter.sendMail(mailOptions);
		console.log('Email sent: %s', info.messageId);
		return { success: true, messageId: info.messageId };
	} catch (error) {
		console.error('Error sending email:', error);
		throw new Error(`Failed to send email: ${error.message}`);
	}
}

export { sendEmail };
