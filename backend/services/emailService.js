const nodemailer = require('nodemailer');
const logger = require('../config/logger');

// Create transporter
const createTransporter = () => {
  // For development, use Gmail or a test service
  if (process.env.NODE_ENV === 'development') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD // Use app password for Gmail
      }
    });
  }
  
  // For production, use a proper email service
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

// Email templates
const emailTemplates = {
            passwordReset: (resetToken, userName) => ({
            subject: 'Password Reset Request',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Password Reset Request</h2>
                <p>Hello ${userName},</p>
                <p>You have requested to reset your password. Click the button below to proceed:</p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${process.env.FRONTEND_URL}/reset-password.html?token=${resetToken}" 
                     style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                    Reset Password
                  </a>
                </div>
                <p>This link will expire in 1 hour for security reasons.</p>
                <p>If you didn't request this password reset, please ignore this email.</p>
                <hr style="margin: 30px 0;">
                <p style="color: #666; font-size: 12px;">
                  This is an automated email from Auth Starter Kit. Please do not reply.
                </p>
              </div>
            `
          }),
  
            emailVerification: (verificationToken, userName) => ({
            subject: 'Verify Your Email Address',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Welcome to Auth Starter Kit!</h2>
                <p>Hello ${userName},</p>
                <p>Thank you for registering! Please verify your email address by clicking the button below:</p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${process.env.FRONTEND_URL}/verify-email.html?token=${verificationToken}" 
                     style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                    Verify Email
                  </a>
                </div>
                <p>This link will expire in 24 hours.</p>
                <hr style="margin: 30px 0;">
                <p style="color: #666; font-size: 12px;">
                  This is an automated email from Auth Starter Kit. Please do not reply.
                </p>
              </div>
            `
          }),
  
  passwordChanged: (userName) => ({
    subject: 'Password Changed Successfully',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Password Changed</h2>
        <p>Hello ${userName},</p>
        <p>Your password has been successfully changed.</p>
        <p>If you didn't make this change, please contact support immediately.</p>
        <hr style="margin: 30px 0;">
        <p style="color: #666; font-size: 12px;">
          This is an automated email from Auth Starter Kit. Please do not reply.
        </p>
      </div>
    `
  })
};

// Send email function
const sendEmail = async (to, template, data = {}) => {
  try {
    const transporter = createTransporter();
    const { subject, html } = emailTemplates[template](data.token || data.verificationToken, data.userName);
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@authstarterkit.com',
      to,
      subject,
      html
    };
    
    const result = await transporter.sendMail(mailOptions);
    
    logger.info('Email sent successfully', {
      to,
      template,
      messageId: result.messageId
    });
    
    return { success: true, messageId: result.messageId };
  } catch (error) {
    logger.error('Email sending failed', {
      to,
      template,
      error: error.message
    });
    
    throw new Error('Failed to send email');
  }
};

// Specific email functions
const sendPasswordResetEmail = async (email, resetToken, userName) => {
  return sendEmail(email, 'passwordReset', { token: resetToken, userName });
};

const sendVerificationEmail = async (email, verificationToken, userName) => {
  return sendEmail(email, 'emailVerification', { verificationToken, userName });
};

const sendPasswordChangedEmail = async (email, userName) => {
  return sendEmail(email, 'passwordChanged', { userName });
};

module.exports = {
  sendEmail,
  sendPasswordResetEmail,
  sendVerificationEmail,
  sendPasswordChangedEmail
}; 