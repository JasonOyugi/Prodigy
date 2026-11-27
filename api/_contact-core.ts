// Shared logic for the contact form function. Files starting with "_" in /api are not
// deployed as their own endpoints, so this is only imported by api/contact.ts.
import nodemailer from "nodemailer"

export interface ContactInput {
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
  /** Honeypot: hidden field real visitors never fill in */
  website?: string
}

export type ValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; error: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

/** Single line, no CR/LF, so values can't break into email headers. */
function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ")
}

export function validateContact(body: unknown): ValidationResult {
  const b = (body ?? {}) as Record<string, unknown>
  const data: ContactInput = {
    firstName: oneLine(clean(b.firstName, 80)),
    lastName: oneLine(clean(b.lastName, 80)),
    email: oneLine(clean(b.email, 200)),
    subject: oneLine(clean(b.subject, 200)),
    message: clean(b.message, 5000),
    website: clean(b.website, 200),
  }
  if (data.firstName.length < 2 || data.lastName.length < 2) return { ok: false, error: "Please enter your full name." }
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Please enter a valid email address." }
  if (data.subject.length < 5) return { ok: false, error: "Please add a subject." }
  if (data.message.length < 10) return { ok: false, error: "Please add a message." }
  return { ok: true, data }
}

export function buildMessage(data: ContactInput, to: string, from: string) {
  const name = `${data.firstName} ${data.lastName}`
  return {
    from: { name: "Prodigy Healthcare website", address: from },
    to,
    replyTo: { name, address: data.email },
    subject: `Website enquiry: ${data.subject}`,
    text: [
      `New message from the contact form on prodigyhealthcare.co.ke`,
      ``,
      `Name:    ${name}`,
      `Email:   ${data.email}`,
      `Subject: ${data.subject}`,
      ``,
      data.message,
      ``,
      `-- Reply to this email to answer ${data.firstName} directly.`,
    ].join("\n"),
  }
}

export interface MailEnv {
  SMTP_HOST?: string
  SMTP_PORT?: string
  SMTP_USER?: string
  SMTP_PASS?: string
  SMTP_FROM?: string
  CONTACT_TO?: string
}

export function createTransport(env: MailEnv) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    throw new Error("SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS)")
  }
  const port = Number(env.SMTP_PORT || 465)
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  })
}
