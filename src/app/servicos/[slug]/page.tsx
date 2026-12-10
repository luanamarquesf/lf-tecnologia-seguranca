import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCards } from "@/components/home/sections";
import { Breadcrumbs, PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { serviceRepository } from "@/lib/repository";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return serviceRepository.list().map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const service = serviceRepository.find((await params).slug);
  return service
    ? pageMetadata(
        service.name,
        service.description,
        `/servicos/${service.slug}/`,
      )
    : {};
}
export default async function Servico({ params }: Props) {
  const service = serviceRepository.find((await params).slug);
  if (!service) notFound();
  return (
    <>
      <PageHeading title={service.name} description={service.description}>
        <Breadcrumbs
          items={[
            { label: "Serviços", href: "/servicos/" },
            { label: service.name },
          ]}
        />
      </PageHeading>
      <div className="wrap section compact detail-grid">
        <div>
          <section>
            <h2>Benefícios</h2>
            <ul className="bullets">
              {service.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Aplicações</h2>
            <ul className="bullets">
              {service.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Perguntas frequentes</h2>
            <div className="faq">
              {service.faq.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <aside className="form-panel">
          <h2>Etapas de atendimento</h2>
          <ol className="numbered">
            {service.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Button asChild>
            <Link href={`/orcamento/?servico=${service.slug}`}>
              Solicitar orçamento
            </Link>
          </Button>
        </aside>
      </div>
      <section className="section surface">
        <div className="wrap">
          <h2>Explore os serviços da LF</h2>
          <ServiceCards all />
        </div>
      </section>
    </>
  );
}
