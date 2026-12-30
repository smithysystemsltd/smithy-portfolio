import { siteConfig } from "@/config/site"
import type { CaseStudy } from "@/app/data/case-studies"
import { academyConfig, getNextAcademyCohort, type AcademyProgram } from "@/app/data/academy"

type BreadcrumbItem = {
  name: string
  path: string
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

export function OrganizationStructuredData() {
  const sameAs = Object.values(siteConfig.socialUrls).filter(
    (url): url is string => Boolean(url),
  )
  const organization = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/`,
    logo: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
    email: siteConfig.businessEmail,
    telephone: siteConfig.phone.tel,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.addressLocality,
      addressCountry: siteConfig.addressCountry,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return <JsonLd data={organization} />
}

export function BreadcrumbStructuredData({ items }: { items: BreadcrumbItem[] }) {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  }

  return <JsonLd data={breadcrumbs} />
}

export function PortfolioStructuredData({
  projects,
}: {
  projects: Pick<CaseStudy, "slug" | "title">[]
}) {
  const portfolioUrl = `${siteConfig.siteUrl}/portfolio/`
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Selected work | Smithy Systems",
    url: portfolioUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${portfolioUrl}${project.slug}/`,
      })),
    },
  }

  return <JsonLd data={collection} />
}

export function AcademyStructuredData({
  programs,
  faq,
}: {
  programs: AcademyProgram[]
  faq: { question: string; answer: string }[]
}) {
  const hub = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteConfig.siteUrl}/academy/#organization`,
    name: "Smithy Systems Academy",
    url: `${siteConfig.siteUrl}/academy/`,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      url: `${siteConfig.siteUrl}/`,
    },
  }
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }

  return (
    <>
      <JsonLd data={hub} />
      {faq.length > 0 && <JsonLd data={faqPage} />}
      {programs.map((program) => (
        <JsonLd
          key={program.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: program.name,
            description: program.outcome,
            provider: {
              "@type": "Organization",
              name: "Smithy Systems",
              url: `${siteConfig.siteUrl}/`,
            },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: "PT30H",
              duration: "P4W",
              offers: {
                "@type": "Offer",
                price: academyConfig.price.toString(),
                priceCurrency: "KES",
                availability: "https://schema.org/InStock",
              },
                startDate: getNextAcademyCohort().toISOString().slice(0, 10),
            },
          }}
        />
      ))}
    </>
  )
}
