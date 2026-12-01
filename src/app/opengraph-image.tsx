import { ImageResponse } from "next/og";

export const alt = "StudySync | Smart Academic & Campus Platform";
export const size = { width: 1200, height: 630 };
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
          padding: "64px",
          background: "#FAF6EE",
          color: "#1E2734",
          fontFamily: "sans-serif",
          border: "12px solid #1E2734",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "#1E2734",
              color: "#FAF6EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            SS
          </div>
          <span style={{ fontSize: "28px", fontWeight: 800 }}>StudySync</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "56px", fontWeight: 900, lineHeight: 1.15 }}>
            Unified Academic &amp; Campus Intelligence
          </div>
          <div style={{ fontSize: "28px", color: "#526071", lineHeight: 1.4 }}>
            Courses, QR Attendance, Early Risk Alerts &amp; AI Career Guidance
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#8B5E34" }}>
          <span>studysync.edu</span>
          <span>Bilingual AR / EN</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

