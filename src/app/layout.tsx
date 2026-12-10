import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QuoteProvider } from "@/features/quote/store";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { default: site.name, template: "%s | " + site.name },
  description: site.description,
  icons: { icon: "/brand/favicon.svg" },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: site.url ? site.url + "/brand/simbolo.svg" : undefined,
    areaServed: [
      { "@type": "City", name: "Camanducaia" },
      { "@type": "City", name: "Extrema" },
      { "@type": "AdministrativeArea", name: "Sul de Minas Gerais" },
    ],
  };
  return (
    <html lang="pt-BR">
      <body>
        <QuoteProvider>
          <Header />
          <main tabIndex={-1} id="conteudo">
            {children}
          </main>
          <Footer />
        </QuoteProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
