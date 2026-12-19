"use client"

import { useRef, useState, type FocusEvent, type FormEvent } from "react"
import { academyConfig, academyPrograms } from "@/app/data/academy"
import { trackEvent } from "@/app/lib/analytics"
import { siteConfig } from "@/config/site"

type FieldName = "organizationName" | "organizationType" | "contactPerson" | "email"
type FieldErrors = Partial<Record<FieldName, string>>

function getFieldError(name: FieldName, value: string): string | undefined {
  if ((name === "organizationName" || name === "contactPerson") && !value.trim()) {
    return "This field is required."
  }
  if (name === "organizationType" && !value) return "Please choose an organization type."
  if (name === "email") {
    if (!value.trim()) return "Please enter your email address."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Please enter a valid email address."
    }
  }
  return undefined
}

export function InstitutionQuoteForm() {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [success, setSuccess] = useState(false)
  const started = useRef(false)

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const target = event.target
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return
    if (!["organizationName", "organizationType", "contactPerson", "email"].includes(target.name)) return

    const field = target.name as FieldName
    const error = getFieldError(field, target.value)
    setErrors((current) => ({ ...current, [field]: error }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const values: Record<FieldName, string> = {
      organizationName: String(data.get("organizationName") ?? "").trim(),
      organizationType: String(data.get("organizationType") ?? ""),
      contactPerson: String(data.get("contactPerson") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
    }
    const fieldErrors: FieldErrors = {}
    for (const field of Object.keys(values) as FieldName[]) {
      const fieldError = getFieldError(field, values[field])
      if (fieldError) fieldErrors[field] = fieldError
    }
    setErrors(fieldErrors)
    setSubmitError("")

    const firstInvalidField = (Object.keys(values) as FieldName[]).find((field) => fieldErrors[field])
    if (firstInvalidField) {
      trackEvent("form_error")
      form.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus()
      return
    }

    const programs = data.getAll("programs").map(String)
    const payload = {
      audience: "institution",
      name: values.contactPerson,
      email: values.email,
      phone: String(data.get("phone") ?? "").trim(),
      company: values.organizationName,
      organizationType: values.organizationType,
      projectType: "",
      role: String(data.get("role") ?? "").trim(),
      programs,
      participantCount: String(data.get("participantCount") ?? "").trim(),
      preferredDelivery: String(data.get("delivery") ?? ""),
      preferredStart: String(data.get("startWindow") ?? "").trim(),
      location: String(data.get("location") ?? "").trim(),
      message: String(data.get("notes") ?? "").trim() || "Institution quote request",
      website: String(data.get("website") ?? ""),
    }

    setSubmitting(true)
    trackEvent("institution_quote_click")
    trackEvent("form_submit")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result: unknown = await response.json().catch(() => null)
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
        throw new Error("Institution quote submission failed.")
      }
      trackEvent("form_success")
      setSuccess(true)
    } catch {
      trackEvent("form_error")
      setSubmitError("We could not send your request. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="contact-form-status" role="status" aria-live="polite">
        <h3>Your quote request was sent.</h3>
        <p>We will review the details and follow up with the next step.</p>
      </div>
    )
  }

  return (
    <form
      className="contact-form academy-form"
      onBlur={handleBlur}
      onFocus={() => {
        if (!started.current) {
          started.current = true
          trackEvent("form_start")
        }
      }}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="academy-form-row">
        <label>
          Organization name *
          <input
            name="organizationName"
            autoComplete="organization"
            required
            maxLength={160}
            aria-invalid={Boolean(errors.organizationName)}
            aria-describedby={errors.organizationName ? "organization-name-error" : undefined}
          />
          {errors.organizationName && <span className="field-error" id="organization-name-error">{errors.organizationName}</span>}
        </label>
        <label>Organization type *
          <select
            name="organizationType"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.organizationType)}
            aria-describedby={errors.organizationType ? "organization-type-error" : undefined}
          >
            <option value="" disabled>Select type</option>
            {academyConfig.institutionOptions.map((option) => <option key={option}>{option}</option>)}
            <option>Other</option>
          </select>
          {errors.organizationType && <span className="field-error" id="organization-type-error">{errors.organizationType}</span>}
        </label>
      </div>
      <div className="academy-form-row">
        <label>
          Contact person *
          <input
            name="contactPerson"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={Boolean(errors.contactPerson)}
            aria-describedby={errors.contactPerson ? "contact-person-error" : undefined}
          />
          {errors.contactPerson && <span className="field-error" id="contact-person-error">{errors.contactPerson}</span>}
        </label>
        <label>Role<input name="role" autoComplete="organization-title" /></label>
      </div>
      <div className="academy-form-row">
        <label>
          Email *
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
          />
          {errors.email && <span className="field-error" id="quote-email-error">{errors.email}</span>}
        </label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <fieldset>
        <legend>Program(s) of interest</legend>
        <div className="academy-check-grid">
          {academyPrograms.map((program) => (
            <label key={program.slug}><input type="checkbox" name="programs" value={program.name} />{program.name}</label>
          ))}
        </div>
      </fieldset>
      <div className="academy-form-row">
        <label>Approximate number of participants<input name="participantCount" type="number" min="1" /></label>
        <label>Preferred delivery
          <select name="delivery" defaultValue="online">
            <option value="online">Online</option>
            <option value="on-site">On-site</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </label>
      </div>
      <div className="academy-form-row">
        <label>Preferred start window<input name="startWindow" /></label>
        <label>Location<input name="location" autoComplete="address-level2" /></label>
      </div>
      <label>Notes<textarea name="notes" /></label>
      <div className="contact-form-trap" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {submitError && (
        <p className="form-error" role="alert">
          {submitError}{" "}Email us directly at <a href={`mailto:${siteConfig.businessEmail}`}>{siteConfig.businessEmail}</a>.
        </p>
      )}
      <button className="button button-dark" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Request a quote"}</button>
    </form>
  )
}
