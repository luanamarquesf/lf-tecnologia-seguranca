export interface Category {
  id: string;
  name: string;
  group: string;
}
export interface Brand {
  id: string;
  name: string;
}
export interface Product {
  slug: string;
  code: string;
  name: string;
  category: string;
  brand: Brand;
  technology: string;
  environment: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  features: string[];
  applications: string[];
  compatibility: string;
  demo: boolean;
  price?: number;
}
export interface Service {
  slug: string;
  name: string;
  description: string;
  benefits: string[];
  applications: string[];
  steps: string[];
  faq: { question: string; answer: string }[];
}
export interface QuoteItem {
  slug: string;
  quantity: number;
}
