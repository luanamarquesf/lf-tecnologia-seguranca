# LF Tecnologia & Segurança

Site institucional e catálogo de orçamento da LF Soluções Tecnológicas e Segurança Patrimonial, em Camanducaia, MG.

## Executar

Requisitos: Node.js 20.9 ou superior e npm. O build na Cloudflare, com Wrangler 4, pede Node.js 22.19 ou superior.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Abra http://localhost:3000. Em macOS ou Linux, use `cp .env.example .env.local`.

## Configurar a operação

- `NEXT_PUBLIC_SITE_URL` — origem HTTPS do site público. Habilita URLs absolutas no sitemap, canonical e imagem Open Graph.
- `NEXT_PUBLIC_WHATSAPP` — telefone comercial brasileiro com código 55 e DDD. Com o campo vazio, as solicitações podem ser preparadas e copiadas no navegador.
- `NEXT_PUBLIC_CNPJ` e `NEXT_PUBLIC_CONTACT_EMAIL` — dados comerciais opcionais do rodapé.
- Revise as categorias e substitua os produtos de demonstração, imagens ilustrativas e marcas de referência pelos dados comerciais autorizados.
- Revise a política de privacidade de acordo com os procedimentos de atendimento da empresa.

Os valores com prefixo `NEXT_PUBLIC_` são públicos e incorporados no build. Gere um novo build para aplicar alterações.

## Arquitetura

O Next.js App Router gera as páginas no build, incluindo detalhes de serviços e produtos via `generateStaticParams`. A Cloudflare publica esse resultado com OpenNext, no runtime de Workers. Pesquisa, filtros, formulário e lista de orçamento são componentes de cliente. O carrinho guarda códigos de produto e quantidades em `localStorage`. O formulário usa React Hook Form e Zod para preparar a mensagem em memória. O envio é feito pelo usuário no WhatsApp. O catálogo lê dados tipados pela interface em `src/lib/repository.ts`. Uma API pode substituir a fonte de dados nesse módulo, mantendo o contrato de apresentação e o modelo de especificações por produto.

## Verificar e publicar

```sh
npm run lint
npm run typecheck
npm run build
```

A publicação na Cloudflare usa OpenNext. O comando de build do projeto é `npx opennextjs-cloudflare build` (ou `npm run deploy` na máquina local). O modo `output: "export"` não gera `.next/standalone`, e o passo de cache do OpenNext falha por isso. Para desenvolvimento, use `npm run dev`. Para ver o site no runtime da Cloudflare, use `npm run preview`.

A referência comercial para busca, filtragem e organização dos cards foi a [categoria de kits na loja Intelbras](https://apploja.intelbras.com.br/seguranca-eletronica/kit). A marca e as imagens ilustrativas foram criadas para este projeto.
