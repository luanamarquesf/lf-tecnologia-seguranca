import Image from "next/image";
import Link from "next/link";
import { Camera, Check, MapPin, Network, Wrench } from "lucide-react";
import { catalog } from "@/lib/repository";
import { steps } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { ProductCard } from "@/components/products/product-card";
import {
  Categories,
  commitments,
  FinalCall,
  processIcons,
  SegmentCards,
  ServiceCards,
} from "@/components/home/sections";
import { HeroCopy } from "@/components/home/hero-copy";

export const metadata = pageMetadata(site.name, site.description, "/");

export default function Home() {
  const categories = catalog.categories();
  return (
    <>
      <section className="hero">
        <div className="hero-image">
          <Image
            src="/images/hero.webp"
            alt=""
            priority
            fill
            sizes="(max-width: 760px) 100vw, 65vw"
          />
        </div>
        <div className="wrap hero-inner">
          <HeroCopy />
        </div>
      </section>
      <div className="assurance">
        <div className="wrap assurance-grid">
          {[
            [
              MapPin,
              "Atendimento regional",
              "Sul de Minas e cidades próximas de SP",
            ],
            [Camera, "Segurança eletrônica", "Câmeras, gravação e alarmes"],
            [
              Network,
              "Redes e conectividade",
              "Infraestrutura para cada imóvel",
            ],
            [
              Wrench,
              "Instalação especializada",
              "Configuração e orientação de uso",
            ],
          ].map(([Icon, title, description]) => {
            const ItemIcon = Icon as typeof MapPin;
            return (
              <div key={String(title)}>
                <ItemIcon size={23} />
                <div>
                  <strong>{String(title)}</strong>
                  <span>{String(description)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <section className="wrap section categories-section">
        <div className="section-heading">
          <div>
            <h2>Categorias de produtos</h2>
            <p>Equipamentos para proteger e conectar seu espaço.</p>
          </div>
          <Link className="text-link" href="/produtos/">
            Ver catálogo completo
          </Link>
        </div>
        <Categories />
      </section>
      <section className="surface section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2>Produtos em destaque</h2>
              <p>Seleção demonstrativa para orientar seu orçamento.</p>
            </div>
            <Link className="text-link" href="/produtos/">
              Ver todos os produtos
            </Link>
          </div>
          <div className="product-grid">
            {catalog
              .list()
              .slice(0, 4)
              .map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  category={
                    categories.find(
                      (category) => category.id === product.category,
                    )?.name ?? ""
                  }
                />
              ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <h2>Serviços especializados</h2>
            <p>Da avaliação do imóvel à instalação e configuração.</p>
          </div>
          <Link className="text-link" href="/servicos/">
            Conhecer os serviços
          </Link>
        </div>
        <ServiceCards />
      </section>
      <section className="section surface">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2>Soluções para cada espaço</h2>
              <p>
                Projetos de acordo com o imóvel, a rotina e a infraestrutura
                disponível.
              </p>
            </div>
          </div>
          <SegmentCards />
        </div>
      </section>
      <section className="wrap section">
        <h2>Como funciona</h2>
        <ol className="process-grid">
          {steps.map((step, index) => {
            const Icon = processIcons[index];
            return (
              <li key={step}>
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <div>
                  <span>Etapa {index + 1}</span>
                  <strong>{step}</strong>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <section className="surface section compact">
        <div className="wrap commitments">
          <h2>Compromissos da LF</h2>
          <ul>
            {commitments.map((item) => (
              <li key={item}>
                <Check size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCall />
    </>
  );
}
