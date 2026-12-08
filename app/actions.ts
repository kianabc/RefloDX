"use server";

import { site } from "@/lib/site";

export type FormState = { ok: boolean; message: string } | null;

const clean = (v: FormDataEntryValue | null, max = 4000) =>
  String(v ?? "").trim().slice(0, max);

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

const notConnected = `This form is not connected to email yet. Please write to ${site.email} directly.`;

/**
 * Delivers a message to the RefloDx inbox using Resend (https://resend.com).
 * Set RESEND_API_KEY and, optionally, CONTACT_TO and CONTACT_FROM in Vercel.
 */
async function deliver(subject: string, replyTo: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "RefloDx Website <website@reflodx.com>",
      to: [process.env.CONTACT_TO ?? site.email],
      reply_to: replyTo,
      subject,
      text,
    }),
  });
  return res.ok;
}

export async function sendInquiry(_prev: FormState, data: FormData): Promise<FormState> {
  // Honeypot: real visitors never fill this in.
  if (clean(data.get("website"))) return { ok: true, message: "Thank you. We will be in touch." };

  const name = clean(data.get("name"), 120);
  const email = clean(data.get("email"), 200);
  const organization = clean(data.get("organization"), 200);
  const type = clean(data.get("type"), 60);
  const subject = clean(data.get("subject"), 200);
  const message = clean(data.get("message"));

  if (!name || !isEmail(email) || !message) {
    return { ok: false, message: "Please add your name, a valid email, and a message." };
  }

  try {
    const sent = await deliver(
      `[${type || "Inquiry"}] ${subject || "Website message"}`,
      email,
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || "-"}\nInquiry type: ${type || "-"}\n\n${message}`,
    );
    if (!sent) return { ok: false, message: notConnected };
  } catch {
    return { ok: false, message: `Something went wrong. Please write to ${site.email}.` };
  }
  return { ok: true, message: "Thank you. Your message is on its way and we will reply soon." };
}

export async function subscribe(_prev: FormState, data: FormData): Promise<FormState> {
  if (clean(data.get("website"))) return { ok: true, message: "You are on the list." };
  const email = clean(data.get("email"), 200);
  if (!isEmail(email)) return { ok: false, message: "Please enter a valid email address." };
  try {
    const sent = await deliver("[Updates signup] New subscriber", email, `Please add ${email} to RefloDx updates.`);
    if (!sent) return { ok: false, message: notConnected };
  } catch {
    return { ok: false, message: `Something went wrong. Please write to ${site.email}.` };
  }
  return { ok: true, message: "You are on the list. We will only write when there is real news." };
}
