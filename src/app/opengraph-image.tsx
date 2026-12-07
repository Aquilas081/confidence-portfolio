import { ImageResponse } from "next/og";

export const alt = "Confidence Okwelle — Law, Data and Artificial Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social sharing card, generated at build time by next/og.
 * Typography uses system stacks because custom fonts are not available to the
 * edge renderer by default — the layout carries the brand instead.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(900px 520px at 12% -10%, #12234d 0%, #070c18 48%, #04060d 100%)",
          color: "#fff",
          fontFamily: "Helvetica, Arial, sans-serif",
          position: "relative",
        }}
      >
        {/* Grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "84px 84px",
            display: "flex",
          }}
        />

        {/* Top rail */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 17,
              letterSpacing: -0.5,
              background: "rgba(255,255,255,0.06)",
            }}
          >
            CO
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 17, letterSpacing: -0.2 }}>Confidence Okwelle</span>
            <span
              style={{
                fontSize: 11,
                letterSpacing: 3.2,
                color: "#7c8aa5",
                marginTop: 4,
              }}
            >
              LAW · DATA · AI
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <span
            style={{
              fontSize: 13,
              letterSpacing: 4,
              color: "#7ba6ff",
              marginBottom: 22,
            }}
          >
            AI ENGINEER · DATA PROFESSIONAL · LEGAL PRACTITIONER
          </span>
          <span
            style={{
              fontSize: 74,
              lineHeight: 1.04,
              letterSpacing: -3.2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Building intelligent solutions</span>
            <span style={{ color: "#c9b8ff" }}>at the intersection of AI,</span>
            <span>Data and Law.</span>
          </span>
        </div>

        {/* Bottom rail */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", gap: 30, fontSize: 15, color: "#a5b1c9" }}>
            <span>LL.B · BL (2018)</span>
            <span>Python · FastAPI</span>
            <span>Machine Learning</span>
          </div>
          <span style={{ fontSize: 15, color: "#7c8aa5" }}>confidenceokwelle.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
