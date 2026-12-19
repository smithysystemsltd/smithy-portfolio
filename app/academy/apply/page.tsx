import type { Metadata } from "next"
import { academyConfig, academyPrograms } from "@/app/data/academy"
import { BreadcrumbStructuredData } from "@/components/seo-structured-data"
import { createPageMetadata } from "@/config/metadata"
import { ApplyForm } from "./ApplyForm"

export const metadata: Metadata = createPageMetadata({
  title: "Apply | Smithy Systems Academy",
  description: "Apply for a four-week practical technology program with Smithy Systems Academy.",
  path: "/academy/apply/",
  imagePath: "/academy/opengraph-image",
})

type ApplyPageProps = {
  searchParams: Promise<{ program?: string | string[] }>
}

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const params = await searchParams
  const requested = Array.isArray(params.program) ? params.program[0] : params.program
  const initialProgram = academyPrograms.some((program) => program.slug === requested) ? requested : ""

  return (
    <>
      <BreadcrumbStructuredData items={[
        { name: "Home", path: "/" },
        { name: "Academy", path: "/academy/" },
        { name: "Apply", path: "/academy/apply/" },
      ]} />
      <main>
        <section className="academy-hero">
          <div className="shell academy-hero-inner">
            <p className="eyebrow">{academyConfig.eyebrow}</p>
            <h1>Apply for a practical program.</h1>
            <p className="academy-hero-copy">{academyConfig.priceLabel} per program. Four weeks of live learning and guided practice.</p>
          </div>
        </section>
        <section className="section">
          <div className="shell academy-quote-grid">
            <div>
              <p className="eyebrow">Individual application</p>
              <h2>Tell us where you are starting.</h2>
              <p>Complete the short application. We will confirm availability and share reservation payment details.</p>
            </div>
            <ApplyForm initialProgram={initialProgram} />
          </div>
        </section>
      </main>
    </>
  )
}
