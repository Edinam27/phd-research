import { ImageResponse } from "next/og";

/**
 * Site-wide Open Graph / Twitter card image (Next file convention — every
 * route without its own opengraph-image inherits this one, and Next injects
 * it into `og:image` and `twitter:image` automatically).
 *
 * Rendered at build/deploy time by satori from the same brand tokens the site
 * uses (ink `#0f1218`, accent `#2f4fd8`, paper `#f5f4ef`), so the card can
 * never drift from the product's look.
 */

export const alt = "Kadi Research Studio — literature reviews, defended";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The eleven-column taxonomy, abstracted into a matrix motif. */
function MatrixMotif() {
  const filled = [true, true, false, true, true, false, true, true, true, false, true];
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      {filled.map((isFilled, index) => (
        <div
          key={index}
          style={{
            width: "22px",
            height: isFilled ? "120px" : "72px",
            marginTop: isFilled ? "0" : "48px",
            backgroundColor: isFilled ? "rgba(47, 79, 216, 0.85)" : "rgba(255, 255, 255, 0.14)",
            borderRadius: "4px",
            display: "flex",
          }}
        />
      ))}
    </div>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f1218",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Header: wordmark + accent rule */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#2f4fd8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f5f4ef",
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            K
          </div>
          <div style={{ display: "flex", color: "#f5f4ef", fontSize: "34px", fontWeight: 600, letterSpacing: "-0.5px" }}>
            Kadi Research Studio
          </div>
        </div>

        {/* Center: tagline + matrix motif */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "48px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                color: "#f5f4ef",
                fontSize: "76px",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-2px",
                maxWidth: "820px",
              }}
            >
              Literature reviews, defended.
            </div>
            <div style={{ display: "flex", color: "#99a1b0", fontSize: "30px", marginTop: "28px" }}>
              Evidence matrix · Field synthesis · Guideline-audited drafts
            </div>
          </div>
          <MatrixMotif />
        </div>

        {/* Footer: domain + free-token hook */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", color: "#2f4fd8", fontSize: "28px", fontWeight: 600 }}>
            kadiresearch.com
          </div>
          <div style={{ display: "flex", color: "#99a1b0", fontSize: "24px" }}>
            100,000 free tokens on signup
          </div>
        </div>
      </div>
    ),
    size,
  );
}
