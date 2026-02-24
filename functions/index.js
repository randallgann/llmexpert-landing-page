// Source: GCP CORS sample (https://docs.cloud.google.com/functions/docs/samples/functions-http-cors)
//         Resend Node.js SDK (https://resend.com/docs/send-with-nodejs)
// functions/index.js

import { Resend } from 'resend';

// Initialize at module scope — reused across invocations (not re-created per request)
const resend = new Resend(process.env.RESEND_API_KEY);
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGIN || 'https://llmexpert.io')
  .split(',')
  .map(o => o.trim());

export const contact = async (req, res) => {
  // Dynamic origin matching — HTTP spec only allows one value in Access-Control-Allow-Origin
  const origin = req.headers.origin;
  const allowedOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];

  // CORS headers on every response — function owns CORS, nginx does NOT duplicate these
  res.set('Access-Control-Allow-Origin', allowedOrigin);
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  res.set('Access-Control-Max-Age', '3600');

  // Preflight response
  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  // Method guard
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message } = req.body || {};

  // Validate required fields — all error responses use { message: "..." } to match contact.tsx errorData?.message
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing required fields: name, email, message' });
  }

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  // Send via Resend SDK
  const { data, error } = await resend.emails.send({
    from: 'LLMExpert.io <contact@llmexpert.io>',
    to: [process.env.CONTACT_EMAIL],
    reply_to: email,  // MAIL-02: reply goes to form submitter
    subject: `Contact from ${name}`,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });

  if (error) {
    console.error('Resend error:', JSON.stringify(error));
    return res.status(500).json({ message: 'Failed to send email. Please try again.' });
  }

  return res.status(200).json({ success: true, id: data.id });
};
