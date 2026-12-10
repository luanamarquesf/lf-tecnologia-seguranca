import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  Building2,
  Cable,
  Camera,
  Cctv,
  ClipboardList,
  HardDrive,
  House,
  MapPin,
  MessageCircle,
  Network,
  Radio,
  Router,
  ShieldCheck,
  Sprout,
  Wifi,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { serviceRepository } from "@/lib/repository";
import { whatsappLink } from "@/config/site";

export const categoryTiles = [
  ["Câmeras de segurança", "grupo=cameras", "dome", Camera],
  ["Kits CFTV", "categoria=kits", "kit", Cctv],
  ["DVR e NVR", "grupo=gravadores", "recorder", HardDrive],
  ["Câmeras Wi-Fi", "categoria=wifi", "wifi", Wifi],
  ["Câmeras IP", "categoria=ip", "bullet", Radio],
  ["Redes e conectividade", "grupo=redes", "switch", Router],
  ["Alarmes", "categoria=alarmes", "alarm", Bell],
  ["Cabos e acessórios", "grupo=acessorios", "cable", Cable],
] as const;

export function Categories() {
  return (
    <div className="category-grid">
      {categoryTiles.map(([label, query, image, Icon]) => (
        <Link
          key={label}
          href={`/produtos/?${query}`}
          className="category-tile"
        >
          <Image
            src={`/images/${image}.webp`}
            alt=""
            width={180}
            height={130}
          />
          <span>
            <Icon size={17} />
            {label}
          </span>
        </Link>
      ))}
    </div>
  );
}
const serviceIcons = [Cctv, Wrench, Radio, Network, Bell, Wifi, ShieldCheck];
export function ServiceCards({ all = false }: { all?: boolean }) {
  return (
    <div className="service-grid">
      {serviceRepository.list().map((service, index) => {
        if (!all && index === 5) return null;
        const Icon = serviceIcons[index];
        return (
          <article className="service-card" key={service.slug}>
            <div className="icon-box">
              <Icon size={23} />
            </div>
            <h3>
              <Link href={`/servicos/${service.slug}/`}>{service.name}</Link>
            </h3>
            <p>{service.description}</p>
            <Link
              className="text-link"
              href={`/orcamento/?servico=${service.slug}`}
              aria-label={`Solicitar orçamento para ${service.name}`}
            >
              Solicitar orçamento
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export const segments = [
  {
    id: "residencial",
    title: "Residencial",
    icon: House,
    description:
      "Proteção e conectividade para residências, apartamentos e condomínios.",
    detail:
      "Câmeras para entradas e áreas comuns, alarmes para acessos e rede para os dispositivos do dia a dia.",
  },
  {
    id: "empresarial",
    title: "Empresarial",
    icon: Building2,
    description:
      "Segurança eletrônica para lojas, escritórios, pousadas e empresas.",
    detail:
      "Planejamento de câmeras para recepções e circulação, gravação local e rede estruturada para a operação.",
  },
  {
    id: "rural",
    title: "Rural",
    icon: Sprout,
    description: "Segurança e conectividade para sítios, fazendas e chácaras.",
    detail:
      "Câmeras e rede para porteiras, galpões e áreas distantes, com avaliação de relevo, energia e alcance do sinal.",
  },
];
export function SegmentCards() {
  return (
    <div className="segment-grid">
      {segments.map(({ id, title, icon: Icon, description, detail }) => (
        <article key={id} className={`segment-card segment-${id}`} id={id}>
          {id === "rural" && (
            <Image
              src="/images/rural.webp"
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
            />
          )}
          <div className="segment-content">
            <Icon size={28} />
            <h3>{title}</h3>
            <p>{description}</p>
            {id === "rural" && <p>{detail}</p>}
            <Link
              className="text-link"
              href={
                id === "rural"
                  ? "/servicos/conectividade-rural/"
                  : `/solucoes/#${id}-detalhes`
              }
            >
              Ver solução {title.toLowerCase()}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export const commitments = [
  "Atendimento personalizado",
  "Soluções dimensionadas conforme a necessidade",
  "Conhecimento técnico",
  "Transparência nos orçamentos",
  "Suporte pós-instalação conforme contratação",
];
export const processIcons = [ClipboardList, MessageCircle, ShieldCheck, Wrench];
export function FinalCall() {
  const link = whatsappLink(
    "Olá! Gostaria de solicitar um orçamento para segurança eletrônica.",
  );
  return (
    <section className="cta-section">
      <div className="wrap cta-inner">
        <div>
          <p className="eyebrow">
            <MapPin size={15} /> Camanducaia e região
          </p>
          <h2>Encontre a solução de segurança ideal para seu espaço.</h2>
        </div>
        <Button variant="contact" asChild>
          <a href={link ?? "/orcamento/#whatsapp"}>
            <MessageCircle size={20} /> Solicitar orçamento pelo WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
}
