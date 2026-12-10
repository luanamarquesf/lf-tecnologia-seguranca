import { Suspense } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { CatalogFromUrl } from "@/features/catalog/catalog";
import { catalog } from "@/lib/repository";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Catálogo de produtos",
  "Explore câmeras, kits CFTV e equipamentos de rede. Monte sua lista para cotação.",
  "/produtos/",
);
export default function Produtos() {
  return (
    <>
      <PageHeading
        title="Catálogo de produtos"
        description="Equipamentos para segurança eletrônica, redes e conectividade."
      />
      <section className="wrap section compact">
        <p className="notice">
          Catálogo demonstrativo. As imagens são ilustrativas e a seleção de
          modelos e marcas é confirmada no orçamento.
        </p>
        <Suspense
          fallback={
            <div
              className="product-grid"
              role="status"
              aria-label="Carregando catálogo"
            >
              {[0, 1, 2, 3].map((item) => (
                <div className="skeleton" key={item} />
              ))}
            </div>
          }
        >
          <CatalogFromUrl
            products={catalog.list()}
            categories={catalog.categories()}
          />
        </Suspense>
      </section>
    </>
  );
}
