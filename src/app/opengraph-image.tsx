import { ImageResponse } from "next/og";

export const alt = "Oki Winarto — System Analyst & AI-Native App Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A1120",
          backgroundImage:
            "linear-gradient(to right, rgba(79,134,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,134,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "56px 64px",
          color: "#EEF2F9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #233452",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                border: "2px solid #233452",
                backgroundColor: "#101A2E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
                <circle cx="13.5" cy="20" r="5.5" stroke="#EEF2F9" strokeWidth="2.8" />
                <path
                  d="M21.5 14.5L24 25.5L27.5 17.5L31 25.5L33.5 14.5"
                  stroke="#4F86FF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                okiwinarto.com
              </span>
              <span style={{ fontSize: "15px", color: "#94A3B8" }}>
                ARCHITECTURAL BLUEPRINT STUDIO · CIREBON · UTC+7
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #233452",
              backgroundColor: "#101A2E",
              padding: "10px 18px",
              borderRadius: "8px",
              fontSize: "16px",
              color: "#4F86FF",
              fontWeight: 600,
            }}
          >
            v2.0 · Laravel × Next.js
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#EEF2F9",
            }}
          >
            Merancang sistem yang jernih, lalu mengorkestrasi AI menjadi aplikasi nyata.
          </div>
          <div style={{ fontSize: "24px", color: "#94A3B8", lineHeight: 1.4 }}>
            Oki Winarto — System Analyst, Pranata Komputer Pemprov Jawa Barat &amp; AI-Native App Builder.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #233452",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <span>/apps · /lab (5 Browser Micro-Tools) · /notes · /cv</span>
          <span style={{ color: "#2DD4BF", fontWeight: 600 }}>me@okiwinarto.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
