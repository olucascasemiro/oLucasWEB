import { ImageResponse } from "next/og";

export const alt = "oLucasWEB | Lucas Casemiro: sites, automações e IA para negócios";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 80px",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(22,163,74,0.35), transparent 55%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <span>oLucas</span>
          <span style={{ color: "#16a34a" }}>WEB</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Sites, automações e IA
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#16a34a" }}>
            para o seu negócio crescer.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#a3a3a3" }}>
          <span>Lucas Casemiro</span>
          <span>olucasweb.com.br</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
