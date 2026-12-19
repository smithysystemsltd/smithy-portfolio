import type { Metadata } from "next"
import { academyConfig } from "@/app/data/academy"
import { BreadcrumbStructuredData } from "@/components/seo-structured-data"
import { createPageMetadata } from "@/config/metadata"
import { siteConfig } from "@/config/site"
import { InstitutionQuoteForm } from "./InstitutionQuoteForm"

export const metadata: Metadata = createPageMetadata({
  title: "Institution training | Smithy Systems Academy",
  description: "Four-week practical technology training for students, staff and teams.",
  path: "/academy/institutions/",
  imagePath: "/academy/opengraph-image",
})

export default function InstitutionsPage() {
  return (
    <>
      <BreadcrumbStructuredData items={[
        { name: "Home", path: "/" },
        { name: "Academy", path: "/academy/" },
        { name: "Institutions", path: "/academy/institutions/" },
      ]} />
      <main>
        <section className="academy-hero">
          <div className="shell academy-hero-inner">
            <p className="eyebrow">{academyConfig.eyebrow}</p>
            <h1>Skills training for your students, staff and teams.</h1>
            <p className="academy-hero-copy">
              Practical four-week programs, delivered online, on-site or in a hybrid format.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="institutions-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">Who we work with</p>
              <h2 id="institutions-heading">Training for organized learning</h2>
            </div>
            <ul className="industry-list">
              {[...academyConfig.institutionOptions].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="included-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">What&apos;s included</p>
              <h2 id="included-heading">A complete cohort program</h2>
            </div>
            <div>
              <ul>{[...academyConfig.institutionIncludes].map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Optional customization</h3>
              <ul>{[...academyConfig.optionalInstitutionCustomizations].map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="delivery-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="delivery-heading">Delivery models</h2></div>
            <div className="academy-timeline">
              {[...academyConfig.deliveryModels].map((item, index) => (
                <article key={item}><span className="service-number">{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3></article>
              ))}
              {academyConfig.trainTheTrainerDefault && (
                <article><span className="service-number">04</span><h3>Train-the-trainer</h3></article>
              )}
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="pricing-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 id="pricing-heading">{academyConfig.institutionPriceLabel}</h2>
              <p>Group and institutional pricing on request.</p>
            </div>
            <div>
              <h3>Procurement</h3>
              <p>Invoice and LPO accepted. Company or organization details can be provided on request.</p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="quote-heading">
          <div className="shell academy-quote-grid">
            <div>
              <p className="eyebrow">Request a quote</p>
              <h2 id="quote-heading">Tell us what your institution needs.</h2>
              <div className="contact-actions">
                <a className="button button-dark" href={siteConfig.whatsapp.url} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                {siteConfig.bookingUrl && <a className="button button-outline" href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a>}
              </div>
            </div>
            <InstitutionQuoteForm />
          </div>
        </section>
      </main>
    </>
  )
}
