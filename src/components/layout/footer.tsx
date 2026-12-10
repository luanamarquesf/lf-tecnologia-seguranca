import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/config/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/">
              <Image
                src="/brand/fundo-escuro.svg"
                alt={site.name}
                width={205}
                height={55}
              />
            </Link>
            <p>
              Segurança eletrônica, instalação de câmeras e infraestrutura de
              redes para residências, empresas e propriedades rurais.
            </p>
          </div>
          <div>
            <h2>Produtos</h2>
            <Link href="/produtos/?categoria=kits">Kits CFTV</Link>
            <Link href="/produtos/?grupo=cameras">Câmeras</Link>
            <Link href="/produtos/?grupo=redes">Redes e conectividade</Link>
            <Link href="/produtos/?grupo=acessorios">Cabos e acessórios</Link>
          </div>
          <div>
            <h2>Institucional</h2>
            <Link href="/servicos/">Serviços</Link>
            <Link href="/solucoes/">Soluções</Link>
            <Link href="/sobre/">Sobre a LF</Link>
            <Link href="/privacidade/">Política de privacidade</Link>
          </div>
          <div>
            <h2>Atendimento</h2>
            <p>
              <MapPin size={16} /> {site.region}
            </p>
            <a
              href={
                whatsappLink("Olá! Gostaria de atendimento.") ??
                "/orcamento/#whatsapp"
              }
            >
              <MessageCircle size={16} /> Atendimento pelo WhatsApp
            </a>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            <Link href="/orcamento/">Solicitar orçamento</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {site.legalName}</span>
          {site.cnpj && <span>CNPJ {site.cnpj}</span>}
        </div>
      </div>
    </footer>
  );
}
