import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Open Graph image. Linked from metadata only when NEXT_PUBLIC_SITE_URL is
 * set, so a production build without that variable does not advertise localhost.
 */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#152033",
          color: "#f4efe6",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: 4,
            color: "#c5d4e8",
            fontFamily: "sans-serif",
          }}
        >
          {site.role.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontFamily: "Georgia, serif" }}>
            {site.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#d5deea",
              maxWidth: 860,
              fontFamily: "sans-serif",
            }}
          >
            Recommendations, personalization, and products that have to understand intent.
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
