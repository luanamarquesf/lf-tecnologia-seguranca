import type { Metadata } from "next";
import { site } from "@/config/site";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = site.url ? site.url + path : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: site.name,
      locale: "pt_BR",
      images: site.url
        ? [
            {
              url: site.url + "/images/hero.webp",
              alt: "Câmera em uma propriedade na serra",
            },
          ]
        : undefined,
    },
  };
}
