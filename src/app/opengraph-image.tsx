import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Jayalaxmi Aripina — Youth Advocate | TEDx Speaker | Young Trustbuilder of the Year 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#3D1018",
          color: "#FAF7F1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(203, 176, 122, 0.42)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#D7BC86",
            fontFamily: "sans-serif",
          }}
        >
          <span>Hyderabad · Telangana · India</span>
          <span>JA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 88,
              lineHeight: 0.96,
              color: "#FAF7F1",
              letterSpacing: "-0.02em",
            }}
          >
            Jayalaxmi Aripina
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 40,
              fontStyle: "italic",
              color: "#E6CFA0",
            }}
          >
            “My voice. My journey. My purpose.”
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(230, 218, 198, 0.85)",
            fontFamily: "sans-serif",
          }}
        >
          Youth Advocate · TEDx Speaker · Young Trustbuilder of the Year 2026
        </div>
      </div>
    ),
    { ...size }
  );
}
