import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: go-to-market that finds its own pipeline`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#fbfbfa",
        color: "#141414",
      }}
    >
      <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: -1 }}>{SITE.name}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, lineHeight: 1.08, letterSpacing: -3 }}>Know who to sell to</div>
        <div style={{ fontSize: 84, lineHeight: 1.08, letterSpacing: -3, color: "#1c6bf0" }}>
          before they know you.
        </div>
      </div>
      <div style={{ fontSize: 28, color: "#8a8a86" }}>{SITE.url.replace(/^https?:\/\//, "")}</div>
    </div>,
    size,
  );
}
