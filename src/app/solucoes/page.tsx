import Link from "next/link";
import { FinalCall, SegmentCards, segments } from "@/components/home/sections";
import { PageHeading } from "@/components/layout/page-heading";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Soluções por segmento",
  "Segurança eletrônica e conectividade para residências, pousadas, empresas, sítios e fazendas na região de Camanducaia.",
  "/solucoes/",
);
export default function Solucoes() {
  return (
    <>
      <PageHeading
        title="Soluções para cada espaço"
        description="Câmeras, alarmes e redes planejados conforme a rotina e a infraestrutura do imóvel."
      />
      <section className="section wrap compact">
        <h2>Onde atuamos</h2>
        <SegmentCards />
      </section>
      <div className="surface section compact">
        <div className="wrap service-grid">
          {segments.map((segment) => (
            <section
              id={`${segment.id}-detalhes`}
              className="service-card"
              key={segment.id}
            >
              <h2>{segment.title}</h2>
              <p>{segment.detail}</p>
              <Link
                className="text-link"
                href={
                  segment.id === "rural"
                    ? "/servicos/conectividade-rural/"
                    : "/orcamento/"
                }
              >
                {segment.id === "rural"
                  ? "Conhecer a conectividade rural"
                  : "Solicitar orçamento"}
              </Link>
            </section>
          ))}
        </div>
      </div>
      <FinalCall />
    </>
  );
}
