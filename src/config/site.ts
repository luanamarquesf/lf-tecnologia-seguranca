export const site = {
  name: "LF Tecnologia & Segurança",
  legalName: "LF Soluções Tecnológicas e Segurança Patrimonial",
  region: "Camanducaia, MG · Sul de Minas e cidades próximas de SP",
  description:
    "Instalação de câmeras, alarmes e infraestrutura de redes em Camanducaia, Monte Verde, Extrema e região.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, ""),
  cnpj: process.env.NEXT_PUBLIC_CNPJ,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
};

export function whatsappLink(message: string) {
  return site.whatsapp && /^55[1-9]\d\d{8,9}$/.test(site.whatsapp)
    ? "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(message)
    : null;
}
