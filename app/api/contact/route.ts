import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Simple in-memory store for pending messages (token -> { data, expires })
const pending = new Map();

// expose to global so confirm route can access the same map in this dev/demo setup
(globalThis as any).__CONTACT_PENDING_INTERNAL__ = pending;

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    // generate verification token
    const token = crypto.randomBytes(20).toString('hex');
    const expires = Date.now() + 15 * 60 * 1000; // 15 minutes

    pending.set(token, { name, email, subject, message, expires });

    // send verification email to the form sender
    const transporter = createTransporter();

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const verifyUrl = `${siteUrl}/api/contact/confirm?token=${token}`;

    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: `Confirmez votre adresse pour envoyer un message à Jean Emeraldo`,
      text: `Bonjour ${name},\n\nVeuillez confirmer votre adresse email en cliquant sur le lien suivant afin que votre message soit envoyé à Jean Emeraldo:\n\n${verifyUrl}\n\nCe lien expirera dans 15 minutes.\n\nSi vous n'avez pas demandé cela, ignorez cet email.`,
      html: `<p>Bonjour ${name},</p><p>Veuillez confirmer votre adresse email en cliquant sur le lien suivant afin que votre message soit envoyé à Jean Emeraldo:</p><p><a href="${verifyUrl}">${verifyUrl}</a></p><p>Ce lien expirera dans 15 minutes.</p><p>Si vous n'avez pas demandé cela, ignorez cet email.</p>`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ ok: true, verificationSent: true });
  } catch (err) {
    console.error('Error initiating contact verification:', err);
    return NextResponse.json({ error: 'Failed to initiate verification' }, { status: 500 });
  }
}
