import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { notFound } from "next/navigation"
import { academyPrograms, academyConfig, formatAcademyCohortDate, getAcademyProgram, getNextAcademyCohort } from "@/app/data/academy"
import { BreadcrumbStructuredData } from "@/components/seo-structured-data"
import { createPageMetadata } from "@/config/metadata"
import { siteConfig } from "@/config/site"

type ProgramPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return academyPrograms.map((program) => ({ slug: program.slug }))
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params
  const program = getAcademyProgram(slug)
  if (!program) return {}
  return createPageMetadata({
    title: `${program.name} | Smithy Systems Academy`,
    description: program.outcome,
    path: `/academy/${program.slug}/`,
    imagePath: `/academy/${program.slug}/opengraph-image`,
  })
}

export default async function AcademyProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params
  const program = getAcademyProgram(slug)
  if (!program) notFound()

  const others = academyPrograms.filter((item) => item.slug !== program.slug)
  const nextCohort = getNextAcademyCohort()
  const nextStart = `Next cohort: ${formatAcademyCohortDate(nextCohort)}`
  const ctaLabel = "Apply"
  const syllabusLink = academyConfig.syllabusLinks[program.slug]
  const faq = [
    ...academyConfig.faq,
    {
      question: `What roles does ${program.name} support?`,
      answer: program.roles.join(", "),
    },
  ]

  return (
    <>
      <BreadcrumbStructuredData items={[
        { name: "Home", path: "/" },
        { name: "Academy", path: "/academy/" },
        { name: program.name, path: `/academy/${program.slug}/` },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: program.name,
            description: program.outcome,
            provider: { "@type": "Organization", name: "Smithy Systems", url: `${siteConfig.siteUrl}/` },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: "PT30H",
              duration: "P4W",
              startDate: nextCohort.toISOString().slice(0, 10),
              offers: { "@type": "Offer", price: academyConfig.price.toString(), priceCurrency: "KES" },
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <section className="academy-hero">
          <div className="shell academy-hero-inner">
            <Link className="closing-cta-text-link" href="/academy/"> <ArrowLeft size={15} /> Back to Academy</Link>
            <p className="eyebrow" style={{ marginTop: 28 }}>{academyConfig.eyebrow}</p>
            <h1>{program.name}</h1>
            <p className="academy-hero-copy">{program.outcome}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={`/academy/apply/?program=${program.slug}`}>
                {ctaLabel} <ArrowUpRight size={17} />
              </Link>
              {syllabusLink ? (
                <a className="button button-light" href={syllabusLink} target="_blank" rel="noopener noreferrer">
                  Request the syllabus
                </a>
              ) : (
                <a className="button button-light" href={`mailto:${siteConfig.businessEmail}?subject=${encodeURIComponent(`Syllabus request: ${program.name}`)}`}>
                  Request the syllabus
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="who-we-help" aria-label="Program facts">
          <div className="shell academy-facts">
            {[
              ["Duration", academyConfig.duration],
              ["Format", academyConfig.deliveryDefault],
              ["Live hours", academyConfig.liveHours],
              ["Level", program.level],
              ["Next start", nextStart],
              ["Price", academyConfig.priceLabel],
            ].map(([label, value]) => (
              <div className="academy-fact" key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="outcomes-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">By the end</p>
              <h2 id="outcomes-heading">You will be able to</h2>
            </div>
            <ul className="industry-list">
              {program.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="curriculum-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="curriculum-heading">Week-by-week curriculum</h2></div>
            <div className="academy-curriculum">
              {program.weeks.map((week, index) => (
                <details key={week.title} open={index === 0}>
                  <summary><span className="service-number">Week {index + 1}</span><span>{week.title}</span></summary>
                  <div className="academy-curriculum-content">
                    <ul>{week.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                    <p><strong>Deliverable:</strong> {week.deliverable}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="capstone-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">Capstone project</p>
              <h2 id="capstone-heading">Build it, then show it.</h2>
              <p>{program.capstone.brief}</p>
            </div>
            <div>
              <h3>Example scenarios</h3>
              <ul className="industry-list">{program.capstone.scenarios.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3 style={{ marginTop: 28 }}>How it is assessed</h3>
              <ul>{program.capstone.assessment.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="tools-heading">
          <div className="shell academy-two-column">
            <div><p className="eyebrow">Tools</p><h2 id="tools-heading">Tools you will use</h2></div>
            <ul className="academy-chip-list">{program.tools.map((tool) => <li className="academy-chip" key={tool}>{tool}</li>)}</ul>
          </div>
        </section>

        <section className="section" aria-labelledby="fit-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">Who it&apos;s for</p>
              <h2 id="fit-heading">A practical fit</h2>
              <ul>{program.roles.map((role) => <li key={role}>{role}</li>)}</ul>
            </div>
            <div>
              <h3>Prerequisites</h3>
              <ul className="industry-list">{program.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
              {program.outOfScope && <p className="field-hint">{program.outOfScope}</p>}
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="sample-week-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="sample-week-heading">A sample week</h2></div>
            <div className="academy-sample-week">
              {program.sampleWeek.map((item) => (
                <article key={item.day}><span className="service-number">{item.day}</span><h3>{item.focus}</h3><p>Live session and guided practice.</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="pricing-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="pricing-heading">Pricing and cohorts</h2></div>
            <div className="academy-price-grid">
              <div className="academy-price-card">
                <span>Per participant</span>
                <strong>{academyConfig.priceLabel}</strong>
                <p>{academyConfig.duration}</p>
                <p>{nextStart}</p>
                {program.cohortSizeCap !== null && <p>Maximum cohort size: {program.cohortSizeCap}</p>}
                <Link className="button button-primary" href={`/academy/apply/?program=${program.slug}`}>{ctaLabel}</Link>
              </div>
              <div className="academy-policy-card">
                <h3>Payment</h3>
                <p>M-Pesa and bank transfer for individuals. Invoice and LPO accepted for institutions.</p>
                <p>{academyConfig.mpesaDetails}</p>
                <p>{academyConfig.bankDetails}</p>
                <h3>Fees and policy</h3>
                <p>{academyConfig.feePolicy}</p>
                {!academyConfig.installmentsEnabled && <p>Installment plans are not enabled.</p>}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="program-faq-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="program-faq-heading">Program FAQ</h2></div>
            <div className="academy-faq">
              {faq.map((item) => (
                <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="also-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="also-heading">Also consider</h2></div>
            <div className="academy-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {others.map((item) => (
                <article className="academy-card" key={item.slug}>
                  <h3>{item.name}</h3><p>{item.outcome}</p>
                  <p className="academy-card-price">{academyConfig.priceLabel}</p>
                  <Link className="button button-dark" href={`/academy/${item.slug}/`}>View program</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="academy-mobile-cta" aria-label="Program application">
          <strong>{academyConfig.priceLabel}</strong>
          <Link className="button button-primary" href={`/academy/apply/?program=${program.slug}`}>{ctaLabel}</Link>
        </div>
      </main>
    </>
  )
}
