"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/features/quote/store";
import { whatsappLink } from "@/config/site";

const navigation = [
  ["Início", "/"],
  ["Produtos", "/produtos/"],
  ["Kits CFTV", "/produtos/?categoria=kits"],
  ["Câmeras", "/produtos/?grupo=cameras"],
  ["Redes e conectividade", "/produtos/?grupo=redes"],
  ["Serviços", "/servicos/"],
  ["Soluções", "/solucoes/"],
  ["Sobre nós", "/sobre/"],
];

export function Header() {
  const { items } = useQuote();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const whatsapp = whatsappLink(
    "Olá! Gostaria de falar com a LF Tecnologia & Segurança.",
  );
  return (
    <header>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="topbar">
        <div className="wrap topbar-content">
          <span>
            <MapPin size={14} /> Atendimento em Camanducaia, Sul de Minas e
            região
          </span>
          <div>
            <a href={whatsapp ?? "/orcamento/#whatsapp"}>
              <MessageCircle size={14} /> WhatsApp
            </a>
            <Link href="/orcamento/">Solicitar orçamento</Link>
          </div>
        </div>
      </div>
      <div className="mainbar wrap">
        <Link href="/" aria-label="LF Tecnologia e Segurança, início">
          <Image
            className="logo"
            src="/brand/horizontal.svg"
            alt="LF Tecnologia & Segurança"
            width={208}
            height={55}
            priority
          />
        </Link>
        <form action="/produtos/" className="header-search" role="search">
          <input
            type="search"
            name="q"
            aria-label="Pesquisar produtos"
            placeholder="O que você está procurando?"
          />
          <button type="submit" aria-label="Buscar no catálogo">
            <Search size={20} />
          </button>
        </form>
        <div className="header-actions">
          <Button variant="outline" className="header-contact" asChild>
            <Link href="/orcamento/">
              <MessageCircle size={19} /> Contato
            </Link>
          </Button>
          <Link
            className="cart-link"
            href="/lista-de-orcamento/"
            aria-label={`Orçamento, ${count} itens`}
          >
            <ClipboardList size={23} />
            <span>{count}</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="main-nav"
            aria-expanded={menu}
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="main-nav"
        className={menu ? "nav is-open" : "nav"}
        aria-label="Navegação principal"
      >
        <div className="wrap nav-links">
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
