import { notFound } from "next/navigation";
import Link from "next/link";
import { catalog } from "@/lib/repository";
import { pageMetadata } from "@/lib/metadata";
import { PageHeading, Breadcrumbs } from "@/components/layout/page-heading";
import { Gallery } from "@/components/products/gallery";
import { ProductCard } from "@/components/products/product-card";
import { AddButton } from "@/components/quote/add-button";
import { Button } from "@/components/ui/button";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return catalog.list().map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const product = catalog.find((await params).slug);
  return product
    ? pageMetadata(
        product.name,
        product.description,
        `/produtos/${product.slug}/`,
      )
    : {};
}
export default async function Produto({ params }: Props) {
  const product = catalog.find((await params).slug);
  if (!product) notFound();
  const categories = catalog.categories();
  const categoryName = (id: string) =>
    categories.find((category) => category.id === id)?.name ?? "";
  return (
    <>
      <PageHeading title={product.name}>
        <Breadcrumbs
          items={[
            { label: "Produtos", href: "/produtos/" },
            {
              label: categoryName(product.category),
              href: `/produtos/?categoria=${product.category}`,
            },
            { label: product.name },
          ]}
        />
      </PageHeading>
      <div className="wrap section compact detail-grid">
        <Gallery images={product.images} name={product.name} />
        <section>
          <p className="eyebrow">
            {product.demo
              ? "Produto demonstrativo"
              : categoryName(product.category)}
          </p>
          <h2>Visão geral</h2>
          <p className="muted">
            {product.brand.name} · Código {product.code}
          </p>
          <p>{product.description}</p>
          <h3>Características principais</h3>
          <ul className="bullets">
            {product.features.map((feature) => (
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
          <div className="button-row">
            <AddButton slug={product.slug} />
            <Button asChild>
              <Link
                href={`/orcamento/?servico=instalacao-cftv&produto=${product.slug}`}
              >
                Solicitar instalação
              </Link>
            </Button>
          </div>
        </section>
      </div>
      <div className="section compact surface">
        <div className="wrap detail-grid">
          <section>
            <h2>Especificações técnicas</h2>
            <dl className="specs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2>Aplicações e compatibilidade</h2>
            <ul className="bullets">
              {product.applications.map((application) => (
                <li key={application}>{application}</li>
              ))}
            </ul>
            <p>{product.compatibility}</p>
          </section>
        </div>
      </div>
      <section className="wrap section">
        <h2>Produtos relacionados</h2>
        <div className="product-grid">
          {catalog.related(product.slug, product.category).map((related) => (
            <ProductCard
              key={related.slug}
              product={related}
              category={categoryName(related.category)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
