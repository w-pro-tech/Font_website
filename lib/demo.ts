import type { ChatWidgetMessage } from "@/components/fonti";

/*
 * Assistente de demonstração da landing page.
 * Responde só a partir do documento "Fonti — visão geral" (o mesmo princípio do produto):
 * cada resposta cita a página de onde vem e, quando não há correspondência, admite que não sabe.
 * É uma correspondência por palavras-chave, sem modelo de linguagem — serve apenas para mostrar a experiência.
 */

const DOC = "Fonti — visão geral";

type Entry = { keywords: string[]; text: string; page: number };

const entries: Entry[] = [
  {
    keywords: ["o que e", "que e o fonti", "como funciona", "para que serve", "fonti faz", "explica"],
    text: "O Fonti transforma os documentos da sua organização (PDFs, FAQs, regulamentos, preçários) num assistente virtual que responde 24/7 com base nesse conteúdo. Carrega os documentos, configura o assistente e publica-o no seu site.",
    page: 1,
  },
  {
    keywords: ["fonte", "citac", "cita", "de onde vem", "origem"],
    text: "Cada resposta indica o documento e a página de onde vem, num chip de fonte como o que vê abaixo. Assim o cliente pode confirmar a informação.",
    page: 2,
  },
  {
    keywords: ["alucin", "inventa", "nao sabe", "errad", "fiavel", "confianc"],
    text: "O assistente responde apenas com base nos seus documentos. Quando não encontra a resposta, diz isso claramente e encaminha para a equipa, em vez de inventar.",
    page: 2,
  },
  {
    keywords: ["lead", "contacto", "humano", "equipa", "pessoa"],
    text: "Quando é preciso um humano, o assistente oferece o botão \"Falar com a equipa\" e guarda o contacto do cliente para que a sua equipa responda depois.",
    page: 2,
  },
  {
    keywords: ["analit", "painel", "estatist", "metric", "sem resposta", "relatorio"],
    text: "O painel mostra as perguntas que ficaram sem resposta. Estas perguntas revelam o que falta na sua documentação, para que a possa completar.",
    page: 2,
  },
  {
    keywords: ["integr", "instal", "site", "codigo", "widget", "incorpor", "wordpress", "programador", "desenvolv"],
    text: "Pode incorporar o widget no seu site com uma linha de código, ou publicar o assistente numa página própria. Não precisa de desenvolvimento.",
    page: 2,
  },
  {
    keywords: ["setor", "sector", "hotel", "turismo", "alojamento", "camara", "municip", "universidade", "escola", "banco", "segurad", "imobili", "publico", "quem"],
    text: "O Fonti foca-se primeiro em setores com muita documentação e perguntas repetidas: turismo (hotéis, alojamentos, operadores turísticos), setor público (câmaras municipais, universidades) e serviços regulados e educação (escolas, bancos, seguradoras, imobiliárias).",
    page: 2,
  },
  {
    keywords: ["quando", "lanc", "disponivel", "data", "janeiro", "roadmap", "fase", "futuro"],
    text: "O widget é a primeira fase e estará disponível no início de janeiro de 2027. Seguem-se a plataforma interna para equipas e, mais tarde, um mini-agente individual.",
    page: 2,
  },
  {
    keywords: ["plataforma interna", "funcionario", "interno", "equipa interna", "colaborador"],
    text: "Na fase 2, a organização poderá carregar documentos grandes, configurar o agente e dar acesso aos funcionários, como um cérebro central para o dia a dia.",
    page: 1,
  },
  {
    keywords: ["chatgpt", "claude", "chatbot", "diferen", "porque", "vantage", "concorr"],
    text: "Ao contrário de um chatbot genérico, o Fonti responde só com base nos documentos da sua organização, cita sempre a fonte, admite quando não sabe e está pronto a integrar no seu site.",
    page: 2,
  },
  {
    keywords: ["documento", "ficheiro", "pdf", "faq", "carregar", "upload", "formato"],
    text: "Pode carregar PDFs, FAQs, regulamentos e preçários. No widget, o foco são ficheiros mais pequenos e perguntas específicas.",
    page: 1,
  },
  {
    keywords: ["hora", "24", "noite", "fim de semana", "horario"],
    text: "O assistente responde 24 horas por dia, incluindo fora do horário de atendimento, para que os seus clientes não fiquem à espera de um email ou de uma chamada.",
    page: 1,
  },
  {
    keywords: ["gratuit", "gratis", "plano", "microempresa", "pequena empresa"],
    text: "As microempresas terão um plano gratuito. No plano gratuito, o widget mostra a nota \"Com tecnologia Fonti\".",
    page: 2,
  },
];

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function answer(question: string): ChatWidgetMessage {
  const q = normalize(question);
  let best: Entry | null = null;
  let bestScore = 0;
  for (const e of entries) {
    const score = e.keywords.reduce((n, k) => (q.includes(k) ? n + k.length : n), 0);
    if (score > bestScore) { best = e; bestScore = score; }
  }
  if (!best) {
    return {
      role: "assistant",
      status: "unanswered",
      text: "Não encontrei esta informação nos documentos. Posso pôr a nossa equipa em contacto consigo.",
    };
  }
  return { role: "assistant", text: best.text, sources: [{ document: DOC, page: best.page }] };
}

export const demoGreeting: ChatWidgetMessage = {
  role: "assistant",
  text: "Olá. Sou o assistente do Fonti e respondo com base na visão geral do produto. Pode perguntar, por exemplo, como funciona, para que setores é ou quando fica disponível.",
};

export const demoSuggestions = ["Como funciona?", "De onde vêm as respostas?", "Quando fica disponível?"];
