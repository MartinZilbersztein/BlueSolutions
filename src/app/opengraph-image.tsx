import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Blue Solutions — Desarrollo de software a medida en Buenos Aires";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/img/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 90px",
          background: "linear-gradient(135deg, #05070d 0%, #0b1730 60%, #12306b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={260} height={260} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 700 }}>Blue Solutions</div>
          <div style={{ fontSize: 38, color: "#9db8ea", lineHeight: 1.25 }}>
            Desarrollo de software a medida
          </div>
          <div style={{ fontSize: 30, color: "#cbd5e1" }}>
            Webs, apps, sistemas y automatizaciones
          </div>
          <div style={{ fontSize: 30, color: "#cbd5e1" }}>
            CABA · Buenos Aires · Argentina
          </div>
        </div>
      </div>
    ),
    size,
  );
}
