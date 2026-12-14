import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },  
});

export const sendEmail = async (to : string , from : string ) => {
    try {
        const mailOptions = {
            from: from,
            to: to,
            subject: 'Welcome to PDFly',
            text: 'Thank you for signing up for PDFly! We are excited to have you on board.',
        };

        await transporter.sendMail(mailOptions);
        return true
    } catch(error){
        return false
    }
};