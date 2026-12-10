"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Product, Category } from "@/types/catalog";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { normalizeSearch } from "@/lib/utils";

const pageSize = 6;
const makeOptions = (values: string[]) =>
  Array.from(new Set(values))
    .sort()
    .map((value) => ({ id: value, name: value }));
export function Catalog({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const params = useSearchParams();
  const [filters, setFilters] = useState({
    q: params.get("q") ?? "",
    category: params.get("categoria") ?? "",
    brand: "",
    technology: "",
    environment: "",
    sort: "",
  });
  const [group, setGroup] = useState(params.get("grupo") ?? "");
  const [limit, setLimit] = useState(pageSize);
  const categoryOptions = categories
    .filter((category) => !group || category.group === group)
    .map((category) => ({ id: category.id, name: category.name }));
  const matches = products.filter(
    (product) =>
      normalizeSearch(product.name).includes(normalizeSearch(filters.q)) &&
      (!filters.category || product.category === filters.category) &&
      (!filters.brand || product.brand.name === filters.brand) &&
      (!filters.technology || product.technology === filters.technology) &&
      (!filters.environment || product.environment === filters.environment) &&
      (!group ||
        categories.some(
          (category) =>
            category.id === product.category && category.group === group,
        )),
  );
  if (filters.sort)
    matches.sort(
      (a, b) =>
        a.name.localeCompare(b.name, "pt-BR") *
        (filters.sort === "za" ? -1 : 1),
    );
  function change(field: keyof typeof filters, value: string) {
    setFilters((current) => ({ ...current, [field]: value }));
    setLimit(pageSize);
  }
  function reset() {
    setFilters({
      q: "",
      category: "",
      brand: "",
      technology: "",
      environment: "",
      sort: "",
    });
    setGroup("");
    setLimit(pageSize);
    window.history.replaceState(null, "", "/produtos/");
  }
  const fields = [
    ["category", "Categoria", categoryOptions],
    ["brand", "Marca", makeOptions(products.map((item) => item.brand.name))],
    [
      "technology",
      "Tecnologia",
      makeOptions(products.map((item) => item.technology)),
    ],
    [
      "environment",
      "Ambiente",
      makeOptions(products.map((item) => item.environment)),
    ],
  ] as const;
  return (
    <div className="catalog-layout">
      <aside className="filter-panel" aria-label="Filtros de produtos">
        <h2>
          <SlidersHorizontal size={20} /> Filtros
        </h2>
        <label>
          Buscar por nome
          <div className="input-icon">
            <Search size={17} />
            <input
              type="search"
              value={filters.q}
              onChange={(event) => change("q", event.target.value)}
              placeholder="Digite um produto"
            />
          </div>
        </label>
        {fields.map(([field, label, options]) => (
          <label key={field}>
            {label}
            <select
              value={filters[field]}
              onChange={(event) => change(field, event.target.value)}
            >
              <option value="">Todas as opções</option>
              {options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
        ))}
        <Button variant="outline" onClick={reset}>
          Limpar filtros
        </Button>
      </aside>
      <div>
        <div className="results-bar">
          <p aria-live="polite">
            {matches.length} {matches.length === 1 ? "produto" : "produtos"}
          </p>
          <label>
            Ordenar{" "}
            <select
              value={filters.sort}
              onChange={(event) => change("sort", event.target.value)}
            >
              <option value="">Destaques</option>
              <option value="az">Nome A–Z</option>
              <option value="za">Nome Z–A</option>
            </select>
          </label>
        </div>
        {matches.length ? (
          <div className="product-grid catalog-grid">
            {matches.slice(0, limit).map((product) => (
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
        ) : (
          <div className="empty">
            <Search size={30} />
            <h2>Nenhum produto encontrado</h2>
            <p>Altere a busca ou limpe os filtros para ver todo o catálogo.</p>
            <Button variant="outline" onClick={reset}>
              Ver todos os produtos
            </Button>
          </div>
        )}
        {matches.length > limit && (
          <div className="load-more">
            <Button
              variant="outline"
              onClick={() => setLimit(limit + pageSize)}
            >
              Carregar mais produtos
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CatalogFromUrl(props: {
  products: Product[];
  categories: Category[];
}) {
  const query = useSearchParams();
  return <Catalog key={query.toString()} {...props} />;
}
