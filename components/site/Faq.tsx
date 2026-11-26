const items = [
  {
    q: "Em que é que o Fonti é diferente do ChatGPT?",
    a: "O Fonti responde só com base nos documentos da sua organização, cita a fonte de cada resposta e, quando não sabe, diz isso e encaminha para a sua equipa. Está pronto a integrar no seu site.",
  },
  {
    q: "Que documentos posso carregar?",
    a: "PDFs, FAQs, regulamentos, preçários e outros documentos de texto. No widget, o foco são ficheiros mais pequenos e perguntas específicas.",
  },
  {
    q: "Preciso de um programador para o instalar?",
    a: "Não. Copia uma linha de código para o seu site ou publica o assistente numa página própria, sem desenvolvimento.",
  },
  {
    q: "O que acontece quando o assistente não sabe a resposta?",
    a: "Diz claramente que não encontrou a informação nos documentos e oferece contacto com a equipa, guardando o contacto do cliente. A pergunta fica registada no painel para que possa completar a documentação.",
  },
  {
    q: "O widget combina com o meu site?",
    a: "Sim. Escolhe o tema escuro, claro ou automático, e o widget usa poucas cores e cantos suaves para não competir com a sua marca.",
  },
  {
    q: "Quando fica disponível?",
    a: "O widget fica disponível no início de janeiro de 2027. Pode pedir acesso antecipado no formulário desta página.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-surface-raised">
      {items.map((it) => (
        <details key={it.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm [&::-webkit-details-marker]:hidden">
            <span className="h3">{it.q}</span>
            <span aria-hidden="true" className="text-ink-muted transition-transform group-open:rotate-45 text-xl leading-none">+</span>
          </summary>
          <p className="body mt-3 mb-0 text-ink-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
