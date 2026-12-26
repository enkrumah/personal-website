import type { Metadata } from "next";
import { site } from "@/content/site";

export function absoluteUrl(path: string) {
  if (!site.url) return undefined;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized === "/" ? "/" : normalized}`;
}

function socialImages() {
  if (!site.url) return undefined;

  return [
    {
      url: `${site.url}/og`,
      width: 1200,
      height: 630,
      alt: `${site.name}, ${site.role}`,
    },
  ];
}

export function createMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title;
  const url = absoluteUrl(path);
  const images = socialImages();

  return {
    title: { absolute: fullTitle },
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      ...(url ? { url } : {}),
      siteName: site.name,
      type: "website",
      locale: "en_US",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
    },
  };
}
