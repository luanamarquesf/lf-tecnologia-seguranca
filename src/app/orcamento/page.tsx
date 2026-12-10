import { Suspense } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { WhatsAppStatus } from "@/components/quote/whatsapp-action";
import { QuoteForm } from "@/features/quote/form";
import { pageMetadata } from "@/lib/metadata";
import { catalog, serviceRepository } from "@/lib/repository";

export const metadata = pageMetadata(
  "Solicitar orçamento",
  "Conte à LF o que seu imóvel precisa. Prepare uma solicitação para atendimento pelo WhatsApp.",
  "/orcamento/",
);
export default function Orcamento() {
  return (
    <>
      <PageHeading
        title="Solicitar orçamento"
        description="Conte o que você precisa para receber uma proposta de equipamentos, instalação ou conectividade."
      />
      <section className="wrap section compact">
        <WhatsAppStatus />
        <Suspense fallback={<p role="status">Carregando formulário…</p>}>
          <QuoteForm
            services={serviceRepository
              .list()
              .map(({ slug, name }) => ({ slug, name }))}
            products={catalog.list().map(({ slug, name }) => ({ slug, name }))}
          />
        </Suspense>
      </section>
    </>
  );
}
