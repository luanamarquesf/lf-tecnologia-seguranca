"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ClipboardList, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/features/quote/store";
import {
  WhatsAppAction,
  WhatsAppStatus,
} from "@/components/quote/whatsapp-action";
import type { Product } from "@/types/catalog";

export function Cart({ products }: { products: Product[] }) {
  const { items, ready, update } = useQuote();
  const [installation, setInstallation] = useState(false);
  const [notes, setNotes] = useState("");
  const entries = items.flatMap((item) => {
    const product = products.find((entry) => entry.slug === item.slug);
    return product ? [{ ...item, product }] : [];
  });
  if (!ready) return <p role="status">Carregando sua lista de orçamento…</p>;
  if (!entries.length)
    return (
      <div className="empty">
        <ClipboardList size={32} />
        <h2>Sua lista está vazia</h2>
        <p>Adicione produtos do catálogo para pedir uma cotação.</p>
        <Button asChild>
          <Link href="/produtos/">Explorar catálogo</Link>
        </Button>
      </div>
    );
  const message = [
    "Olá! Gostaria de solicitar um orçamento à LF Tecnologia & Segurança.",
    "",
    "Produtos:",
    ...entries.map(
      ({ product, quantity }) =>
        `• ${quantity} × ${product.name} (${product.code}${product.demo ? ", referência demonstrativa" : ""})`,
    ),
    "",
    `Instalação: ${installation ? "Sim, gostaria de incluir." : "Não solicitada."}`,
    notes.trim() ? `Observações: ${notes.trim()}` : "",
  ]
    .filter((line, index, lines) => line || index < lines.length - 1)
    .join("\n");
  return (
    <div className="cart-grid">
      <section>
        <h2>Produtos selecionados</h2>
        <ul className="cart-list">
          {entries.map(({ product, quantity, slug }) => (
            <li key={slug}>
              <Image src={product.images[0]} alt="" width={96} height={80} />
              <div>
                <Link className="cart-title" href={`/produtos/${slug}/`}>
                  {product.name}
                </Link>
                <p className="muted">
                  {product.demo ? "Demonstrativo · " : ""}
                  {product.code}
                </p>
                <div className="quantity">
                  <button
                    disabled={quantity === 1}
                    aria-label={`Diminuir quantidade de ${product.name}`}
                    onClick={() => update(slug, quantity - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <output aria-label={`Quantidade de ${product.name}`}>
                    {quantity}
                  </output>
                  <button
                    disabled={quantity === 999}
                    aria-label={`Aumentar quantidade de ${product.name}`}
                    onClick={() => update(slug, quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    aria-label={`Remover ${product.name}`}
                    onClick={() => update(slug, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link className="text-link" href="/produtos/">
          Continuar no catálogo
        </Link>
      </section>
      <section className="form-panel">
        <h2>Detalhes da solicitação</h2>
        <label className="check-field">
          <input
            type="checkbox"
            checked={installation}
            onChange={(event) => setInstallation(event.target.checked)}
          />{" "}
          Quero incluir instalação
        </label>
        <label>
          Observações
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            maxLength={1000}
            rows={4}
            placeholder="Cidade, tipo de imóvel ou outra informação para a cotação"
          />
        </label>
        <WhatsAppStatus />
        <WhatsAppAction message={message} />
      </section>
    </div>
  );
}
