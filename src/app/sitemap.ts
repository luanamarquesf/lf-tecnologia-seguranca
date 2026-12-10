import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { catalog, serviceRepository } from "@/lib/repository";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = [
    "/",
    "/produtos/",
    "/servicos/",
    "/solucoes/",
    "/sobre/",
    "/orcamento/",
    "/privacidade/",
    ...catalog.list().map((product) => `/produtos/${product.slug}/`),
    ...serviceRepository.list().map((service) => `/servicos/${service.slug}/`),
  ];
  return paths.map((path) => ({ url: site.url + path }));
}
