import { PageHeading } from "@/components/layout/page-heading";
import { FinalCall, ServiceCards } from "@/components/home/sections";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Serviços de segurança eletrônica",
  "Instalação de CFTV em Camanducaia, Extrema e região, além de manutenção, alarmes, redes e conectividade rural.",
  "/servicos/",
);
export default function Servicos() {
  return (
    <>
      <PageHeading
        title="Serviços especializados"
        description="Instalação, manutenção e configuração de sistemas de segurança eletrônica e redes."
      />
      <section className="wrap section">
        <h2>Como podemos ajudar</h2>
        <ServiceCards all />
      </section>
      <FinalCall />
    </>
  );
}
