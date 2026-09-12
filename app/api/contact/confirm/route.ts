import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

// Access the same in-memory pending store from the contact route.
// For simplicity in this demo we recreate a minimal compatible store access.
// NOTE: In production use a shared DB or cache instead.
const pending = globalThis.__CONTACT_PENDING__ as Map<string, any> | undefined;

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

async function sendToOwner(entry: any) {
  const transporter = createTransporter();
  const toAddress = process.env.CONTACT_TO || 'jeanemeraldo@gmail.com';

  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: toAddress,
    subject: `[Contact confirmé] ${entry.subject}`,
    text: `Nom: ${entry.name}\nEmail: ${entry.email}\n\n${entry.message}`,
    html: `<p><strong>Nom:</strong> ${entry.name}</p><p><strong>Email:</strong> ${entry.email}</p><div style="white-space:pre-wrap">${entry.message}</div>`,
  };

  await transporter.sendMail(mailOptions);
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const token = url.searchParams.get('token');
    if (!token) return NextResponse.json({ error: 'Missing token' }, { status: 400 });

    // retrieve pending map from global (set by contact route)
    const store = (globalThis as any).__CONTACT_PENDING_INTERNAL__;
    if (!store) {
      return NextResponse.json({ error: 'No pending store available' }, { status: 500 });
    }

    const entry = store.get(token);
    if (!entry) return NextResponse.json({ error: 'Invalid or expired token' }, { status: 404 });
    if (entry.expires < Date.now()) {
      store.delete(token);
      return NextResponse.json({ error: 'Token expired' }, { status: 410 });
    }

    await sendToOwner(entry);
    store.delete(token);

    // redirect to a confirmation page or return a simple success JSON
    const successUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    return NextResponse.redirect(`${successUrl}/?contact_confirmed=1`);
  } catch (err) {
    console.error('Confirmation error', err);
    return NextResponse.json({ error: 'Failed to confirm' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    if (!token) return NextResponse.json({ error: 'Missing token' }, { status: 400 });

    const store = (globalThis as any).__CONTACT_PENDING_INTERNAL__;
    if (!store) {
      return NextResponse.json({ error: 'No pending store available' }, { status: 500 });
    }

    const entry = store.get(token);
    if (!entry) return NextResponse.json({ error: 'Invalid or expired token' }, { status: 404 });
    if (entry.expires < Date.now()) {
      store.delete(token);
      return NextResponse.json({ error: 'Token expired' }, { status: 410 });
    }

    await sendToOwner(entry);
    store.delete(token);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Confirmation POST error', err);
    return NextResponse.json({ error: 'Failed to confirm' }, { status: 500 });
  }
}
