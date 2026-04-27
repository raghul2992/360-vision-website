import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Create SMTP transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,   // sathish@magbot.ai
        pass: process.env.SMTP_PASS    // App Password
      }
    });

    // Email options
    const mailOptions = {
      from: `"360Vision Support" <${process.env.SMTP_USER}>`,  // shows as "360Vision Support" in inbox
      replyTo: data.email,             // visitor's email
      to: process.env.SMTP_USER,       // your inbox
      subject: `Contact Form: ${data.firstName} ${data.lastName}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Company:</strong> ${data.company || 'Not provided'}</p>
        <p><strong>Industry:</strong> ${data.industry}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message || 'No message provided'}</p>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: "Email sent successfully!"
    });

  } catch (error) {
    console.error('Email sending failed:', error);
    return NextResponse.json({
      success: false,
      message: "Failed to send email"
    }, { status: 500 });
  }
}