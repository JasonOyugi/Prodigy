// Vercel serverless function: POST /api/contact
// Emails contact-form messages to info@prodigyhealthcare.co.ke via the MailSafi mailbox (SMTP).
// Required Vercel environment variables: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
// Optional: SMTP_FROM (defaults to SMTP_USER), CONTACT_TO (defaults to info@prodigyhealthcare.co.ke)
import type { IncomingMessage, ServerResponse } from "node:http"
import { buildMessage, createTransport, validateContact } from "./_contact-core.js"

type Req = IncomingMessage & { body?: unknown }

function send(res: ServerResponse, status: number, body: object) {
  res.statusCode = status
  res.setHeader("Content-Type", "application/json")
  res.end(JSON.stringify(body))
}

export default async function handler(req: Req, res: ServerResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return send(res, 405, { ok: false, error: "Method not allowed" })
  }

  let body = req.body
  if (typeof body === "string") {
    try { body = JSON.parse(body) } catch { body = {} }
  }

  const result = validateContact(body)
  if (!result.ok) return send(res, 400, { ok: false, error: result.error })

  // Bots fill every field; pretend success so they don't retry.
  if (result.data.website) return send(res, 200, { ok: true })

  const env = process.env
  const to = env.CONTACT_TO || "info@prodigyhealthcare.co.ke"
  const from = env.SMTP_FROM || env.SMTP_USER || to

  try {
    const transport = createTransport(env)
    await transport.sendMail(buildMessage(result.data, to, from))
    return send(res, 200, { ok: true })
  } catch (error) {
    console.error("contact form send failed:", error instanceof Error ? error.message : error)
    return send(res, 502, { ok: false, error: "We couldn't send your message right now." })
  }
}
