import Link from "next/link";
import type { ReactNode } from "react";
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Caminho da página" className="breadcrumbs">
      <ol>
        <li>
          <Link href="/">Início</Link>
        </li>
        {items.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Link href={href}>{label}</Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function PageHeading({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-heading">
      <div className="wrap">
        {children ?? <Breadcrumbs items={[{ label: title }]} />}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
