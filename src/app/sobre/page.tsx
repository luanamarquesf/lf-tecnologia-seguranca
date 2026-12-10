import { MapPin, ShieldCheck } from "lucide-react";
import { FinalCall } from "@/components/home/sections";
import { PageHeading } from "@/components/layout/page-heading";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sobre a LF",
  "Conheça a LF Soluções Tecnológicas e Segurança Patrimonial, empresa de segurança eletrônica e redes em Camanducaia, MG.",
  "/sobre/",
);
export default function Sobre() {
  return (
    <>
      <PageHeading
        title="Sobre a LF"
        description="LF Soluções Tecnológicas e Segurança Patrimonial"
      />
      <section className="wrap section detail-grid">
        <div>
          <h2>Segurança eletrônica e conectividade</h2>
          <p>
            A LF atua com instalação e manutenção de câmeras, configuração de
            gravadores e acesso remoto, instalação de alarmes e infraestrutura
            de redes. Também orienta a seleção de equipamentos de informática,
            materiais elétricos e acessórios para cada projeto.
          </p>
          <p>
            O atendimento começa com a avaliação do imóvel, dos pontos que
            precisam de cobertura e da infraestrutura existente. A proposta
            detalha os equipamentos e os serviços previstos.
          </p>
        </div>
        <div className="form-panel">
          <MapPin />
          <h2>Atendimento regional</h2>
          <p>
            Com base em Camanducaia, MG, a LF atende Monte Verde, Extrema,
            municípios do Sul de Minas e cidades próximas no estado de São
            Paulo.
          </p>
          <ShieldCheck />
          <h2>Escopo técnico</h2>
          <p>
            O trabalho da LF se concentra em equipamentos, implantação,
            configuração e manutenção de sistemas eletrônicos.
          </p>
        </div>
      </section>
      <FinalCall />
    </>
  );
}
