import type { Service } from "@/types/catalog";

const entries = [
  [
    "instalacao-cftv",
    "Instalação de CFTV",
    "Projeto e instalação de câmeras, cabeamento e gravadores para registrar as áreas prioritárias do imóvel.",
    "Cobertura planejada para entradas e circulação",
    "Casas, lojas, pousadas e propriedades rurais",
    "Preciso de internet para gravar?",
    "A gravação local pode funcionar sem internet. O acesso de fora do imóvel depende de uma conexão adequada.",
  ],
  [
    "manutencao",
    "Manutenção de sistemas",
    "Diagnóstico de falhas, revisão de câmeras, conexões e gravação em sistemas de segurança eletrônica.",
    "Identificação de falhas e revisão preventiva",
    "Sistemas com perda de imagem, falhas de gravação ou cabeamento danificado",
    "Podem avaliar um sistema existente?",
    "Sim. Informe os modelos instalados e os sintomas para orientar a avaliação.",
  ],
  [
    "acesso-remoto",
    "Configuração de acesso remoto",
    "Configuração do acesso às imagens em dispositivos autorizados e orientação para uso do aplicativo.",
    "Consulta às imagens por usuários autorizados",
    "Clientes que precisam consultar câmeras fora do imóvel",
    "O acesso remoto exige internet?",
    "Sim. A conexão e os recursos disponíveis dependem da infraestrutura e dos equipamentos.",
  ],
  [
    "infraestrutura-redes",
    "Infraestrutura de redes",
    "Planejamento e instalação de cabeamento estruturado, pontos de rede e equipamentos de conectividade.",
    "Pontos de rede dimensionados para o uso",
    "Escritórios, pousadas e imóveis com câmeras IP",
    "É possível aproveitar o cabeamento atual?",
    "A avaliação verifica a categoria dos cabos, o estado das conexões e a capacidade da rede.",
  ],
  [
    "instalacao-alarmes",
    "Instalação de alarmes",
    "Instalação de centrais e sensores de acordo com os acessos e a rotina do imóvel.",
    "Detecção em pontos definidos no projeto",
    "Imóveis residenciais e comerciais",
    "Como são escolhidos os sensores?",
    "A escolha considera os acessos, a circulação, as condições do ambiente e a central utilizada.",
  ],
  [
    "conectividade-rural",
    "Conectividade rural",
    "Planejamento de rede e câmeras para sítios, fazendas e chácaras, considerando distâncias, terreno e energia.",
    "Cobertura nos pontos prioritários da propriedade",
    "Porteiras, galpões, sedes e anexos",
    "É possível ligar pontos distantes?",
    "A viabilidade depende das distâncias, dos obstáculos e da infraestrutura de energia. A avaliação orienta o tipo de enlace.",
  ],
  [
    "projetos-personalizados",
    "Projetos personalizados",
    "Dimensionamento conjunto de câmeras, alarmes e conectividade para as necessidades do imóvel.",
    "Equipamentos e infraestrutura definidos em conjunto",
    "Imóveis com múltiplos ambientes e demandas de cobertura",
    "O projeto pode ser implantado em etapas?",
    "A avaliação ajuda a identificar prioridades e definir o que pode ser instalado em cada etapa.",
  ],
];
export const steps = [
  "Solicitação de orçamento",
  "Avaliação das necessidades",
  "Definição dos equipamentos e da solução",
  "Instalação e configuração",
];
export const services: Service[] = entries.map(
  ([slug, name, description, benefit, application, question, answer]) => ({
    slug,
    name,
    description,
    benefits: [benefit, "Orientação para uso da solução instalada"],
    applications: [application],
    steps,
    faq: [
      { question, answer },
      {
        question: "Como solicitar uma avaliação?",
        answer:
          "Envie sua cidade, o tipo de imóvel e as necessidades no formulário de orçamento.",
      },
    ],
  }),
);
