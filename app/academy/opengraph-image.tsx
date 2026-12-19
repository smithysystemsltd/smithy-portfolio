import { ImageResponse } from "next/og"

export const alt = "Smithy Systems Academy"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function AcademyOpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "72px", backgroundColor: "#101010",
        color: "#f5f4f1", fontFamily: "Arial, sans-serif",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ width: "12px", height: "48px", backgroundColor: "#ed1c24" }} />
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "2px" }}>SMITHY SYSTEMS</span>
        </div>
        <div style={{ fontSize: "68px", lineHeight: 1.08, fontWeight: 700, maxWidth: "900px" }}>
          Smithy Systems Academy
        </div>
        <div style={{ color: "#ed1c24", fontSize: "24px", letterSpacing: "3px" }}>
          PRACTICAL TECH SKILLS / NAIROBI
        </div>
      </div>
    ),
    { ...size },
  )
}
