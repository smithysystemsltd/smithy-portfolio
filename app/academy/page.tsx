import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, BarChart3, Bot, Code2 } from "lucide-react"
import { academyConfig, academyPrograms, formatAcademyCohortDate, getNextAcademyCohort } from "@/app/data/academy"
import { BreadcrumbStructuredData, AcademyStructuredData } from "@/components/seo-structured-data"
import { createPageMetadata } from "@/config/metadata"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = createPageMetadata({
  title: "Smithy Systems Academy | Practical tech skills in Nairobi",
  description: "Four-week practical technology programs for individuals and institutions, delivered live online.",
  path: "/academy/",
  imagePath: "/academy/opengraph-image",
})

const icons = [BarChart3, Code2, Bot]

export default function AcademyHubPage() {
  const nextCohort = formatAcademyCohortDate(getNextAcademyCohort())

  return (
    <>
      <BreadcrumbStructuredData items={[{ name: "Home", path: "/" }, { name: "Academy", path: "/academy/" }]} />
      <AcademyStructuredData programs={academyPrograms} faq={[...academyConfig.faq]} />
      <main>
        <section className="academy-hero">
          <div className="shell academy-hero-inner">
            <p className="eyebrow">{academyConfig.eyebrow}</p>
            <h1>Practical tech skills in four weeks.</h1>
            <p className="academy-hero-copy">
              Learn by building real projects with the team that ships real products.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/academy/apply/">
                Apply as an individual <ArrowUpRight size={17} />
              </Link>
              <Link className="button button-light" href="/academy/institutions/">
                Train your institution <ArrowUpRight size={17} />
              </Link>
            </div>
            <p className="academy-hero-note">{academyConfig.priceLabel} per program. 4 weeks. Live online classes.</p>
          </div>
        </section>

        {nextCohort && (
          <section className="who-we-help" aria-label="Next cohorts">
            <div className="shell who-we-help-inner">
              <p className="eyebrow">Next cohorts</p>
              <ul className="industry-list">
                {academyPrograms.map((program) => (
                  <li key={program.slug}>{program.name}: {nextCohort}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="programs-heading">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Programs</p>
                <h2 id="programs-heading">Choose what you will build.</h2>
              </div>
            </div>
            <div className="academy-grid">
              {academyPrograms.map((program, index) => {
                const Icon = icons[index]
                return (
                  <article className="academy-card" key={program.slug}>
                    <div className={`academy-card-accent academy-card-accent-${program.accent}`}>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3><Link href={`/academy/${program.slug}/`}>{program.name}</Link></h3>
                    <p className="academy-card-outcome">{program.outcome}</p>
                    <div className="academy-card-facts">
                      <span>{academyConfig.duration}</span>
                      <span>{academyConfig.deliveryDefault}</span>
                      <span>{program.sessionTime}</span>
                    </div>
                    <ul className="academy-chip-list">
                      {program.skills.map((skill) => <li className="academy-chip" key={skill}>{skill}</li>)}
                    </ul>
                    <p className="academy-card-price">{academyConfig.priceLabel}</p>
                    <div className="academy-card-actions">
                      <Link className="button button-dark" href={`/academy/${program.slug}/`}>View program</Link>
                      <Link className="button button-outline" href={`/academy/apply/?program=${program.slug}`}>Apply</Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="why-heading">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Why learn with Smithy</p>
                <h2 id="why-heading">Practical training, not passive watching.</h2>
              </div>
            </div>
            <div className="academy-value-grid">
              {[
                ["Taught by people who ship client work", "Learn from the way real work is planned and delivered."],
                ["Build, do not just watch", "Every program ends in a capstone project."],
                ["Small live cohorts", "Cohort size details will be confirmed in the configuration."],
                ["Real tools, not toy examples", "Use the tools and workflows covered in each program."],
              ].map(([title, copy]) => (
                <article className="academy-value-card" key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="timeline-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="timeline-heading">How the four weeks work</h2></div>
            <div className="academy-timeline">
              {[
                ["Week 1", "Foundations"],
                ["Week 2", "Core skills"],
                ["Week 3", "Build"],
                ["Week 4", "Capstone and showcase"],
              ].map(([week, title]) => (
                <article key={week}>
                  <span className="service-number">{week}</span>
                  <h3>{title}</h3>
                  <p>Live teaching, guided practice and project feedback.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="audiences-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="audiences-heading">Choose how you train</h2></div>
            <div className="academy-audience-grid">
              <article className="academy-audience-card">
                <p className="eyebrow">For individuals</p>
                <h3>Build skills and a portfolio.</h3>
                <p>Designed for students, graduates, career-switchers, professionals and freelancers. You leave with practical project work and a Smithy Systems certificate of completion.</p>
                <Link className="button button-dark" href="/academy/apply/">Apply as an individual</Link>
              </article>
              <article className="academy-audience-card">
                <p className="eyebrow">For institutions</p>
                <h3>Train a student or team cohort.</h3>
                <p>For universities, colleges, TVETs, schools, NGOs, SMEs and corporate teams. Request aligned curriculum, live delivery and progress reporting.</p>
                <Link className="button button-dark" href="/academy/institutions/">Request a quote</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="leave-with-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">What you leave with</p>
              <h2 id="leave-with-heading">Useful work you can show.</h2>
            </div>
            <ul className="industry-list">
              {academyConfig.certificatesEnabled && <li>{academyConfig.certificateWording}</li>}
              {academyConfig.capstoneEnabled && <li>Portfolio-ready capstone</li>}
              {academyConfig.toolkitEnabled && <li>{academyConfig.toolkitLabel}</li>}
              {academyConfig.communityEnabled && academyConfig.communityChannel && (
                <li>
                  <a href={academyConfig.communityChannel} target="_blank" rel="noopener noreferrer">
                    {academyConfig.communityChannelLabel}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="requirements-heading">
          <div className="shell academy-two-column">
            <div>
              <p className="eyebrow">Before you start</p>
              <h2 id="requirements-heading">Requirements</h2>
            </div>
            <ul className="industry-list">
              <li>Laptop: {academyConfig.laptopRequirements}</li>
              <li>{academyConfig.stableInternet}</li>
              <li>{academyConfig.basicComputerLiteracy}</li>
              <li>No prior experience needed</li>
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-heading">
          <div className="shell">
            <div className="section-heading"><h2 id="faq-heading">Frequently asked questions</h2></div>
            <div className="academy-faq">
              {[...academyConfig.faq].map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-cta" aria-labelledby="academy-final-heading">
          <div className="shell closing-cta-inner">
            <div>
              <p className="eyebrow">Not sure which program fits?</p>
              <h2 id="academy-final-heading">Talk through it with our team.</h2>
            </div>
            <div className="closing-cta-actions">
              <a className="button button-primary" href={siteConfig.whatsapp.url} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              {siteConfig.bookingUrl && <a className="closing-cta-text-link" href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">Book a free 30-minute call</a>}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
