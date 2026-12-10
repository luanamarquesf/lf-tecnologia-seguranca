import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/catalog";
import { AddButton } from "@/components/quote/add-button";
export function ProductCard({
  product,
  category,
}: {
  product: Product;
  category: string;
}) {
  const href = `/produtos/${product.slug}/`;
  return (
    <article className="product-card">
      <Link
        href={href}
        className="product-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image src={product.images[0]} alt="" width={390} height={270} />
        {product.demo && <span className="product-badge">Demonstrativo</span>}
      </Link>
      <div className="product-body">
        <p className="eyebrow">
          {category} <span>· {product.brand.name}</span>
        </p>
        <h3>
          <Link href={href}>{product.name}</Link>
        </h3>
        <ul>
          {product.features.slice(0, 2).map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        {product.price !== undefined && (
          <p className="price">
            {product.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
        )}
        <div className="card-actions">
          <Link
            className="text-link"
            href={href}
            aria-label={`Ver detalhes de ${product.name}`}
          >
            Ver detalhes
          </Link>
          <AddButton slug={product.slug} />
        </div>
      </div>
    </article>
  );
}
