"use client"

import { useState, type FormEvent } from "react"
import { academyPrograms } from "@/app/data/academy"
import { trackEvent } from "@/app/lib/analytics"
import { siteConfig } from "@/config/site"

type ApplyFormProps = { initialProgram?: string }

export function ApplyForm({ initialProgram }: ApplyFormProps) {
  const [step, setStep] = useState(1)
  const [selectedProgram, setSelectedProgram] = useState(initialProgram || "")
  const [details, setDetails] = useState({ name: "", email: "", phone: "", county: "" })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  function nextStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const county = String(data.get("county") ?? "").trim()
    if (!name || !email || !phone || !county) {
      setError("Please complete your name, email, phone and county or town.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }
    setError("")
    setDetails({ name, email, phone, county })
    setStep(2)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const goal = String(data.get("goal") ?? "").trim()
    if (!selectedProgram || !goal) {
      setError("Please choose a program and add a short goal.")
      return
    }

    const payload = {
      audience: "individual",
      name: details.name,
      email: details.email,
      phone: details.phone,
      county: details.county,
      program: selectedProgram,
      cohort: String(data.get("cohort") ?? "").trim(),
      status: String(data.get("status") ?? ""),
      experience: String(data.get("experience") ?? ""),
      laptopAccess: String(data.get("laptopAccess") ?? ""),
      heardAbout: String(data.get("heardAbout") ?? "").trim(),
      message: goal,
      website: String(data.get("website") ?? ""),
    }

    setSubmitting(true)
    setError("")
    trackEvent("apply_click")
    trackEvent("form_submit")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error("Submission failed")
      trackEvent("form_success")
      setSuccess(true)
    } catch {
      trackEvent("form_error")
      setError("We could not send your application. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="academy-status" role="status" aria-live="polite">
        <h3>Your application was sent.</h3>
        <p>Next steps:</p>
        <ol>
          <li>We confirm your place and programme details.</li>
          <li>You pay to reserve a seat via M-Pesa or bank transfer details shared by the team.</li>
          <li>You receive onboarding information before the cohort begins.</li>
        </ol>
      </div>
    )
  }

  const whatsappMessage = `Hi Smithy Systems, I'd like to apply for ${selectedProgram ? academyPrograms.find((program) => program.slug === selectedProgram)?.name : "an Academy program"}.`
  const whatsappUrl = `https://wa.me/${siteConfig.phone.tel.slice(1)}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div>
      {step === 1 ? (
        <form className="academy-form" onSubmit={nextStep} noValidate>
          <p className="field-hint">Step 1 of 2: Your details</p>
          <div className="academy-form-row">
            <label>Name *<input name="name" autoComplete="name" required /></label>
            <label>Email *<input name="email" type="email" autoComplete="email" required /></label>
          </div>
          <div className="academy-form-row">
            <label>Phone *<input name="phone" type="tel" autoComplete="tel" required /></label>
            <label>County / town *<input name="county" autoComplete="address-level2" required /></label>
          </div>
          <div className="contact-form-trap" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark" type="submit">Continue</button>
        </form>
      ) : (
        <form className="academy-form" onSubmit={handleSubmit} noValidate>
          <p className="field-hint">Step 2 of 2: Program and background</p>
          <label>Program *
            <select value={selectedProgram} onChange={(event) => setSelectedProgram(event.target.value)} name="program" required>
              <option value="" disabled>Select a program</option>
              {academyPrograms.map((program) => <option key={program.slug} value={program.slug}>{program.name}</option>)}
            </select>
          </label>
          <label>Preferred cohort
            <select name="cohort" defaultValue="dates coming soon">
              <option value="dates coming soon">Next cohort: dates coming soon</option>
              {academyPrograms.find((program) => program.slug === selectedProgram)?.nextStart && (
                <option>{academyPrograms.find((program) => program.slug === selectedProgram)?.nextStart}</option>
              )}
            </select>
          </label>
          <div className="academy-form-row">
            <label>Current status
              <select name="status" defaultValue="">
                <option value="">Select status</option>
                <option>Student</option><option>Graduate</option><option>Employed</option><option>Self-employed</option><option>Other</option>
              </select>
            </label>
            <label>Experience level
              <select name="experience" defaultValue="">
                <option value="">Select level</option>
                <option>Complete beginner</option><option>Some experience</option><option>Working in a related role</option>
              </select>
            </label>
          </div>
          <label>Laptop access
            <select name="laptopAccess" defaultValue="">
              <option value="">Select</option><option value="yes">Yes</option><option value="no">No</option>
            </select>
          </label>
          <label>How did you hear about us?<input name="heardAbout" /></label>
          <label>Your goal<textarea name="goal" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Submit application"}</button>
          <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click")}>Continue on WhatsApp</a>
          <button className="button button-outline" type="button" onClick={() => setStep(1)}>Back</button>
        </form>
      )}
    </div>
  )
}
