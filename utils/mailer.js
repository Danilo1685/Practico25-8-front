const nodemailer = require('nodemailer');

// Configurar el transporte del correo
const transporter = nodemailer.createTransport({    
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // true para 465, false para otros puertos
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
})

const sendEmail = async ({ to, subject, html }) => {
    return transporter.sendMail({
        from: process.env.MAIL_FROM,
        to,
        subject,
        html,
    })
}

module.exports = {sendEmail}