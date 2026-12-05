import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { siteConfig } from "@/config/site";
import { brandAssets, brandColors } from "@/config/brand";

export const alt = `${siteConfig.name} — ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The supplied logo, used as-is on a light field (its navy lettering needs one).
const logoData = await readFile(join(process.cwd(), "public", brandAssets.logo.src), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;
const logoHeight = 96;
const logoWidth = Math.round((logoHeight * brandAssets.logo.width) / brandAssets.logo.height);

export default function OpengraphImage() {
  const stages = ["Discover", "Define", "Design", "Develop", "Validate", "Launch"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: brandColors.background,
          color: brandColors.navy,
          borderTop: `10px solid ${brandColors.navy}`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img>. */}
        <img src={logoSrc} width={logoWidth} height={logoHeight} alt="" />
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>Turning Business Challenges Into Digital Solutions</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stages.map((s, i) => {
              const active = i === 2 || i === 3;
              return (
                <div
                  key={s}
                  style={{
                    display: "flex",
                    padding: "10px 18px",
                    borderRadius: 999,
                    border: `1px solid ${active ? brandColors.blue : "#CFD6E1"}`,
                    fontSize: 20,
                    color: active ? brandColors.white : brandColors.slateText,
                    background: active ? brandColors.blue : "transparent",
                  }}
                >
                  {s}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", fontSize: 18, color: brandColors.slateText, letterSpacing: 2, textTransform: "uppercase" }}>{siteConfig.descriptor}</div>
        </div>
      </div>
    ),
    size,
  );
}
