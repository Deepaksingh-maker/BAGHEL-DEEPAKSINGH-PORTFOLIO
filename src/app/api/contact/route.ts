import { promises as fs } from 'node:fs'
import path from 'node:path'
import { siteConfig } from '@/data/siteConfig'

interface ContactPayload {
  name?: unknown
  email?: unknown
  message?: unknown
}

function getGatewayConfig() {
  const web3FormsKey =
    process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ''
  const resendKey = process.env.RESEND_API_KEY || ''
  return {
    web3FormsKey,
    resendKey,
    configured: Boolean(web3FormsKey || resendKey),
  }
}

export async function GET() {
  const { configured } = getGatewayConfig()
  return Response.json({ configured })
}

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return Response.json(
      { delivered: false, message: 'Invalid JSON request body.' },
      { status: 400 },
    )
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || !email || !message) {
    return Response.json(
      { delivered: false, message: 'Please fill in your name, email, and message.' },
      { status: 400 },
    )
  }

  // Persist a local backup log in dev (best-effort; skipped cleanly on read-only serverless hosts)
  try {
    const dir = path.join(process.cwd(), '.data')
    await fs.mkdir(dir, { recursive: true })
    await fs.appendFile(
      path.join(dir, 'inquiries.jsonl'),
      `${JSON.stringify({ timestamp: new Date().toISOString(), name, email, message })}\n`,
      'utf8',
    )
  } catch {
    // Ignore filesystem errors on read-only deployments
  }

  const { web3FormsKey, resendKey } = getGatewayConfig()
  if (web3FormsKey) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(6500),
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: name,
          replyto: email,
          name,
          email,
          message,
        }),
      })

      const data = (await res.json().catch(() => null)) as {
        success?: boolean
        message?: string
      } | null

      if (res.ok && data?.success) {
        return Response.json({
          delivered: true,
          provider: 'web3forms',
          message: `Message delivered to ${siteConfig.email}.`,
        })
      }

      return Response.json(
        {
          delivered: false,
          message: data?.message || 'Email provider rejected the submission. Use Gmail Web below.',
        },
        { status: 502 },
      )
    } catch {
      return Response.json(
        {
          delivered: false,
          message: 'Email provider timed out. Please use Send via Gmail Web below.',
        },
        { status: 504 },
      )
    }
  }

  if (resendKey) {
    try {
      const fromAddress = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(6500),
        body: JSON.stringify({
          from: fromAddress,
          to: [siteConfig.email],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      })

      if (res.ok) {
        return Response.json({
          delivered: true,
          provider: 'resend',
          message: `Message delivered to ${siteConfig.email}.`,
        })
      }

      return Response.json(
        {
          delivered: false,
          message: 'Resend API could not deliver right now. Use Send via Gmail Web below.',
        },
        { status: 502 },
      )
    } catch {
      return Response.json(
        {
          delivered: false,
          message: 'Resend request timed out. Use Send via Gmail Web below.',
        },
        { status: 504 },
      )
    }
  }

  // Fallback on live serverless deployments (e.g. Vercel): attempt server-side FormSubmit with strict timeout
  try {
    const originHeader = request.headers.get('origin') || 'https://baghel-deepaksingh-portfolio.vercel.app'
    const refererHeader = request.headers.get('referer') || `${originHeader}/`
    const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originHeader,
        Referer: refererHeader,
      },
      signal: AbortSignal.timeout(5500),
      body: JSON.stringify({
        name,
        email,
        message,
        _replyto: email,
        _subject: `Portfolio Inquiry from ${name}`,
        _captcha: 'false',
        _template: 'table',
      }),
    })

    const data = (await res.json().catch(() => null)) as {
      success?: boolean | string
      message?: string
    } | null

    if (res.ok && (data?.success === true || data?.success === 'true')) {
      return Response.json({
        delivered: true,
        provider: 'formsubmit',
        message: `Sent directly to ${siteConfig.email}.`,
      })
    }

    return Response.json(
      {
        delivered: false,
        message:
          data?.message ||
          `Email delivery awaits one-time activation in ${siteConfig.email} (check Inbox/Spam) or WEB3FORMS_ACCESS_KEY on Vercel.`,
      },
      { status: 502 },
    )
  } catch {
    return Response.json(
      {
        delivered: false,
        message: `Email gateway timed out on this network. Add WEB3FORMS_ACCESS_KEY in Vercel Environment Variables for instant delivery to ${siteConfig.email}.`,
      },
      { status: 504 },
    )
  }
}
