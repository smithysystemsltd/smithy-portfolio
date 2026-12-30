import { NextResponse } from "next/server"
import {
  projectTypeOptions,
  timelineOptions,
} from "@/app/data/contact"
import { academyConfig, academyPrograms } from "@/app/data/academy"
import { siteConfig } from "@/config/site"

const rateLimitWindowMs = 10 * 60 * 1000
const rateLimitMaximum = 5
const rateLimitByIp = new Map<string, { count: number; resetAt: number }>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isAllowedOption(value: string, options: readonly string[]): boolean {
  return value === "" || options.includes(value)
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.map(readString).filter((item) => item.length > 0)
    : []
}

function getRateLimitKey(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp

  const forwardedFor = request.headers.get("x-forwarded-for")
  return forwardedFor?.split(",")[0]?.trim() || "unknown"
}

function isRateLimited(key: string, now: number): boolean {
  for (const [ip, limit] of rateLimitByIp) {
    if (limit.resetAt <= now) rateLimitByIp.delete(ip)
  }

  const current = rateLimitByIp.get(key)
  if (!current || current.resetAt <= now) {
    if (rateLimitByIp.size >= 10_000) {
      const oldestKey = rateLimitByIp.keys().next().value
      if (oldestKey) rateLimitByIp.delete(oldestKey)
    }
    rateLimitByIp.set(key, { count: 1, resetAt: now + rateLimitWindowMs })
    return false
  }
  if (current.count >= rateLimitMaximum) return true

  current.count += 1
  return false
}

async function sendEmail(
  apiKey: string,
  from: string,
  message: Record<string, unknown>,
): Promise<{ ok: boolean; status: number; providerId?: string; providerError?: string }> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, ...message }),
    signal: AbortSignal.timeout(10_000),
  })

  const body = await response.text()
  let providerId: string | undefined
  let providerError: string | undefined

  if (body) {
    try {
      const parsed: unknown = JSON.parse(body)
      if (isRecord(parsed)) {
        providerId = readString(parsed.id) || undefined
        providerError = readString(parsed.message) || undefined
      }
    } catch {
      providerError = body.slice(0, 500)
    }
  }

  return { ok: response.ok, status: response.status, providerId, providerError }
}

export async function POST(request: Request) {
  let parsed: unknown
  try {
    parsed = await request.json()
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 })
  }

  if (!isRecord(parsed)) {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 })
  }

  if (readString(parsed.website)) {
    return NextResponse.json({ ok: true })
  }

  const name = readString(parsed.name)
  const email = readString(parsed.email)
  const company = readString(parsed.company)
  const projectType = readString(parsed.projectType)
  const timeline = readString(parsed.timeline)
  const message = readString(parsed.message)
  const audience = readString(parsed.audience)
  const program = readString(parsed.program)
  const phone = readString(parsed.phone)
  const county = readString(parsed.county)
  const organizationType = readString(parsed.organizationType)
  const participantCount = readString(parsed.participantCount)
  const preferredDelivery = readString(parsed.preferredDelivery)
  const preferredStart = readString(parsed.preferredStart)
  const location = readString(parsed.location)
  const cohort = readString(parsed.cohort)
  const status = readString(parsed.status)
  const experience = readString(parsed.experience)
  const laptopAccess = readString(parsed.laptopAccess)
  const heardAbout = readString(parsed.heardAbout)
  const role = readString(parsed.role)
  const programs = readStringArray(parsed.programs)

  const validAudience = audience === "" || audience === "individual" || audience === "institution"
  const baseValid = (
    !name ||
    !isValidEmail(email) ||
    name.length > 120 ||
    company.length > 160 ||
    !isAllowedOption(projectType, projectTypeOptions.map(({ value }) => value)) ||
    !isAllowedOption(timeline, [...timelineOptions]) ||
    !validAudience
  )
  const messageValid = message.length >= (audience ? 1 : 20) && message.length <= 10_000
  const validProgramNames = academyPrograms.map((academyProgram) => academyProgram.name)
  const validProgramSlugs: readonly string[] = academyPrograms.map(
    (academyProgram) => academyProgram.slug,
  )
  const validInstitutionRequest =
    audience !== "institution" ||
    (
      Boolean(company) &&
      company.length <= 160 &&
      Boolean(organizationType) &&
      [...academyConfig.institutionOptions, "Other"].includes(organizationType) &&
      phone.length <= 40 &&
      role.length <= 120 &&
      programs.every((item) => validProgramNames.includes(item)) &&
      participantCount.length <= 10 &&
      (!participantCount || (/^\d+$/.test(participantCount) && Number(participantCount) > 0)) &&
      ["online", "on-site", "hybrid"].includes(preferredDelivery) &&
      preferredStart.length <= 200 &&
      location.length <= 200
    )
  const validIndividualApplication =
    audience !== "individual" ||
    (
      validProgramSlugs.includes(program) &&
      phone.length <= 40 &&
      county.length <= 200 &&
      cohort.length <= 200 &&
      status.length <= 80 &&
      experience.length <= 80 &&
      ["", "yes", "no"].includes(laptopAccess) &&
      heardAbout.length <= 200
    )

  if (baseValid || !messageValid || !validInstitutionRequest || !validIndividualApplication) {
    return NextResponse.json(
      { error: "Please check your details and try again." },
      { status: 400 },
    )
  }

  if (isRateLimited(getRateLimitKey(request), Date.now())) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": "600" } },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  const to = siteConfig.businessEmail
  if (!apiKey || !from || !to) {
    console.error(
      "Contact email is not configured: set RESEND_API_KEY, RESEND_FROM_EMAIL, and CONTACT_TO_EMAIL.",
    )
    return NextResponse.json(
      { error: "Email delivery is not configured." },
      { status: 503 },
    )
  }

  const notificationText = audience
    ? [
        audience === "institution"
          ? "New Smithy Systems Academy institution quote request"
          : "New Smithy Systems Academy individual application",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Audience: ${audience}`,
        ...(audience === "individual"
          ? [
              `Program: ${program || "Not provided"}`,
              `County/town: ${county || "Not provided"}`,
              `Preferred cohort: ${cohort || "Not provided"}`,
              `Current status: ${status || "Not provided"}`,
              `Experience level: ${experience || "Not provided"}`,
              `Laptop access: ${laptopAccess || "Not provided"}`,
              `How heard about us: ${heardAbout || "Not provided"}`,
            ]
          : [
              `Organization: ${company || "Not provided"}`,
              `Organization type: ${organizationType || "Not provided"}`,
              `Role: ${role || "Not provided"}`,
              `Programs: ${programs.join(", ") || "Not provided"}`,
              `Participants: ${participantCount || "Not provided"}`,
              `Preferred delivery: ${preferredDelivery || "Not provided"}`,
              `Preferred start: ${preferredStart || "Not provided"}`,
              `Location: ${location || "Not provided"}`,
            ]),
        "",
        "Message:",
        message || "Not provided",
      ].join("\n")
    : [
        "New website enquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Project type: ${projectType || "Not provided"}`,
        `Timeline: ${timeline || "Not provided"}`,
        "",
        "What they are working on:",
        message,
      ].join("\n")

  const notification = {
    to: [to],
    reply_to: email,
    subject: audience
      ? `Academy ${audience === "institution" ? "quote request" : "application"} from ${name}`
      : `New website enquiry from ${name}`,
    text: notificationText,
  }

  try {
    const result = await sendEmail(apiKey, from, notification)
    if (!result.ok) {
      console.error("Contact email delivery failed", {
        status: result.status,
        providerError: result.providerError,
      })
      return NextResponse.json(
        { error: "We could not send your message. Please try again later." },
        { status: 502 },
      )
    }
    console.info("Contact email delivered", {
      status: result.status,
      providerId: result.providerId,
    })
  } catch (error) {
    console.error(
      "Contact email delivery failed",
      error instanceof Error ? error.message : "network error",
    )
    return NextResponse.json(
      { error: "We could not send your message. Please try again later." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
