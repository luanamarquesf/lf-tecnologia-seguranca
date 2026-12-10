import { categories, products } from "@/data/products";
import { services } from "@/data/services";

export const catalog = {
  list: () => products,
  categories: () => categories,
  find: (slug: string) => products.find((product) => product.slug === slug),
  related: (slug: string, category: string) => {
    const group = categories.find((item) => item.id === category)?.group;
    return products
      .filter((product) => product.slug !== slug)
      .sort(
        (a, b) =>
          Number(
            categories.find((item) => item.id === b.category)?.group === group,
          ) -
          Number(
            categories.find((item) => item.id === a.category)?.group === group,
          ),
      )
      .slice(0, 4);
  },
};
export const serviceRepository = {
  list: () => services,
  find: (slug: string) => services.find((service) => service.slug === slug),
};
