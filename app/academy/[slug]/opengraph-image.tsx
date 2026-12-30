import { ImageResponse } from "next/og"
import { academyConfig, academyPrograms, getAcademyProgram } from "@/app/data/academy"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return academyPrograms.map((program) => ({ slug: program.slug }))
}

export default async function AcademyProgramOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = getAcademyProgram(slug)
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "72px", backgroundColor: "#101010",
        color: "#f5f4f1", fontFamily: "Arial, sans-serif",
      }}>
        <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "2px" }}>SMITHY SYSTEMS ACADEMY</span>
        <div style={{ display: "flex", fontSize: "68px", lineHeight: 1.08, fontWeight: 700, maxWidth: "900px" }}>
          {program?.name || "Practical Program"}
        </div>
        <div style={{ display: "flex", color: "#ed1c24", fontSize: "24px", letterSpacing: "3px" }}>4 WEEKS / {academyConfig.priceLabel}</div>
      </div>
    ),
    { ...size },
  )
}
