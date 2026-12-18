import type { Metadata } from "next";

export const SITE_URL = "https://www.mineraltrack.shop";

export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "MineralTrack digital mineral transport authorization platform",
};

interface PublicPageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function createPublicPageMetadata({
  title,
  description,
  path,
}: PublicPageMetadataInput): Metadata {
  const brandedTitle = `${title} | MineralTrack`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      siteName: "MineralTrack",
      locale: "en_IN",
      type: "website",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
