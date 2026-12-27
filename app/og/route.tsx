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
          background: "#e7edf1",
          color: "#1c2430",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#b44512",
            fontFamily: "sans-serif",
          }}
        >
          {site.role}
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
              color: "#4e5b6a",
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
