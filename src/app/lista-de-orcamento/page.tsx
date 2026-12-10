import { PageHeading } from "@/components/layout/page-heading";
import { Cart } from "@/features/quote/cart";
import { catalog } from "@/lib/repository";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata(
    "Lista de orçamento",
    "Revise os produtos que deseja cotar com a LF.",
    "/lista-de-orcamento/",
  ),
  robots: { index: false, follow: true },
};
export default function Lista() {
  return (
    <>
      <PageHeading
        title="Lista de orçamento"
        description="Revise os itens, ajuste as quantidades e informe se deseja incluir a instalação."
      />
      <section className="wrap section compact">
        <Cart products={catalog.list()} />
      </section>
    </>
  );
}
