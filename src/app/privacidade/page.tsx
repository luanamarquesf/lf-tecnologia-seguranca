import Link from "next/link";
import { site } from "@/config/site";
import { PageHeading } from "@/components/layout/page-heading";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Política de privacidade",
  "Entenda como o site usa os dados do formulário e armazena a lista de orçamento.",
  "/privacidade/",
);
export default function Privacidade() {
  return (
    <>
      <PageHeading title="Política de privacidade" />
      <article className="wrap section compact prose">
        <h2>Formulário de orçamento</h2>
        <p>
          O formulário prepara uma mensagem no navegador. A LF recebe nome,
          telefone, cidade e detalhes do projeto quando você decide enviar a
          mensagem pelo WhatsApp. Essas informações são usadas para avaliar o
          pedido, responder e preparar a proposta.
        </p>
        <h2>Lista de orçamento</h2>
        <p>
          O navegador armazena os identificadores e as quantidades dos itens
          adicionados. Você pode remover os produtos na lista ou limpar os dados
          do site nas configurações do navegador.
        </p>
        <h2>WhatsApp</h2>
        <p>
          O envio ocorre em um serviço externo, sujeito à política de
          privacidade do WhatsApp. Revise a mensagem antes de enviá-la.
        </p>
        <h2>Contato sobre seus dados</h2>
        <p>
          Solicitações relacionadas aos dados enviados podem ser feitas pelos
          canais de atendimento da LF.{" "}
          {site.email ? (
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          ) : (
            <Link className="text-link" href="/orcamento/#whatsapp">
              Canal de atendimento
            </Link>
          )}
        </p>
      </article>
    </>
  );
}
