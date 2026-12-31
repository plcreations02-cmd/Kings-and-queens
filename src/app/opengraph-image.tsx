import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kings & Queens — Find Your Perfect PG";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public/kq-logo-trimmed.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #081c21 0%, #0f4c54 58%, #0b2e34 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 380,
            height: "100%",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt={alt}
            width={360}
            height={381}
            style={{ objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            marginLeft: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "10px 20px",
              borderRadius: 9999,
              border: "1px solid rgba(94, 234, 212, 0.35)",
              background: "rgba(13, 148, 136, 0.2)",
              color: "#99f6e4",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              marginBottom: 28,
            }}
          >
            KINGS &amp; QUEENS PG ECOSYSTEM
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "#ffffff",
              marginBottom: 24,
            }}
          >
            Find Your Perfect PG.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "#cbd5e1",
              maxWidth: 560,
              marginBottom: 40,
            }}
          >
            Discover comfortable PG accommodation and experience smarter,
            simpler PG living with Kings &amp; Queens.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              paddingTop: 20,
              borderTop: "1px solid rgba(255, 255, 255, 0.16)",
              fontSize: 22,
              fontWeight: 600,
              color: "#5eead4",
              letterSpacing: "0.02em",
            }}
          >
            kingsandqueens.tech
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
