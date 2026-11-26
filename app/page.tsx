import { ChatWidget, Icon, SourceChip, buttonClass, type ChatWidgetMessage, type IconName } from "@/components/fonti";
import { DemoProvider, OpenDemoButton } from "@/components/site/Demo";
import { Faq } from "@/components/site/Faq";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Waitlist } from "@/components/site/Waitlist";

const heroConversation: ChatWidgetMessage[] = [
  { role: "user", text: "A que horas é o check-out?" },
  {
    role: "assistant",
    text: "O check-out é até às 11h00. Pode pedir saída tardia até às 14h00 na receção, sujeito a disponibilidade.",
    sources: [{ document: "Regulamento interno", page: 4 }, { document: "Preçário 2027", page: 2 }],
  },
  { role: "user", text: "Têm estacionamento para autocarros?" },
  {
    role: "assistant",
    status: "unanswered",
    text: "Não encontrei esta informação nos documentos. Posso pôr a nossa equipa em contacto consigo.",
  },
];

const problems: { icon: IconName; title: string; text: string }[] = [
  { icon: "clock", title: "Sem respostas fora do horário", text: "Clientes e utentes ficam à espera de um email ou de uma chamada, e muitos desistem." },
  { icon: "inbox", title: "Canais sobrecarregados", text: "A equipa responde vezes sem conta às mesmas perguntas, em vez de tratar do que importa." },
  { icon: "search", title: "Informação difícil de encontrar", text: "O que os clientes procuram está enterrado em regulamentos e PDFs extensos." },
];

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "upload", title: "Carregue os documentos", text: "PDFs, FAQs, regulamentos e preçários. O Fonti organiza o conteúdo por si." },
  { icon: "settings", title: "Configure o assistente", text: "Dê-lhe um nome, escolha o tema e defina o contacto para quando for preciso uma pessoa." },
  { icon: "globe", title: "Publique no seu site", text: "Cole uma linha de código no site ou publique o assistente numa página própria." },
];

const differentiators: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Sem respostas inventadas", text: "Quando não sabe, admite-o e encaminha para a sua equipa." },
  { icon: "user", title: "Recolha de contactos", text: "Quando é preciso um humano, guarda o contacto do cliente para lhe responder depois." },
  { icon: "chart", title: "Painel de perguntas sem resposta", text: "Veja o que os clientes perguntam e o que falta na sua documentação." },
  { icon: "zap", title: "Pronto em minutos", text: "Widget para o site que já tem ou página própria, sem desenvolvimento." },
];

const sectors: { icon: IconName; title: string; text: string; examples: string }[] = [
  { icon: "hotel", title: "Turismo", text: "Horários, políticas, preços e serviços, respondidos a qualquer hora e em qualquer fuso.", examples: "Hotéis, alojamentos locais, operadores turísticos" },
  { icon: "landmark", title: "Setor público", text: "Regulamentos, prazos e procedimentos explicados com a referência ao documento oficial.", examples: "Câmaras municipais, instituições públicas, universidades" },
  { icon: "school", title: "Serviços regulados e educação", text: "Condições, preçários e regras em linguagem clara, sempre com a fonte à vista.", examples: "Escolas, bancos, seguradoras, imobiliárias" },
];

const roadmap = [
  { badge: "Janeiro de 2027", current: true, title: "Widget", text: "Um assistente público para o seu site ou para uma página própria, a partir de documentos mais pequenos." },
  { badge: "Fase 2", current: false, title: "Plataforma interna", text: "Documentos grandes e acesso para funcionários: um cérebro central para o dia a dia da organização." },
  { badge: "Futuro", current: false, title: "Mini-agente individual", text: "CV, portfólio e documentos profissionais num agente que outras pessoas podem consultar." },
];

function SectionHeading({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="label m-0 mb-3 text-primary-text">{eyebrow}</p>
      <h2 id={id} className="h1 m-0">{title}</h2>
      {text ? <p className="body m-0 mt-3 text-ink-muted">{text}</p> : null}
    </div>
  );
}

function Wordmark() {
  return <span style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 20, lineHeight: "28px" }}>Fonti</span>;
}

export default function Home() {
  return (
    <DemoProvider>
      <a href="#conteudo" className={buttonClass("secondary", "sm", "skip-link")}>Saltar para o conteúdo</a>

      <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur supports-[backdrop-filter]:bg-surface/75">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
          <a href="#" className="no-underline" aria-label="Fonti, início"><Wordmark /></a>
          <nav aria-label="Principal" className="hidden flex-1 md:block">
            <ul className="m-0 flex list-none gap-1 p-0">
              {[["Como funciona", "#como-funciona"], ["Vantagens", "#vantagens"], ["Para quem", "#para-quem"], ["Perguntas", "#faq"]].map(([label, href]) => (
                <li key={href}><a href={href} className={buttonClass("ghost", "sm", "no-underline !text-ink-muted hover:!text-ink")}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <ThemeToggle />
            <a href="#acesso" className={buttonClass("secondary", "sm", "no-underline")}>Pedir acesso</a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:pt-24 lg:pb-24">
          <div className="max-w-xl">
            <p className="caption m-0 mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface-raised px-3 py-1 text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Disponível em janeiro de 2027
            </p>
            <h1 id="hero-title" className="display m-0">Os seus documentos, a responder 24/7.</h1>
            <p className="body m-0 mt-6 max-w-lg text-ink-muted" style={{ fontSize: 17, lineHeight: "26px" }}>
              O Fonti transforma os PDFs, FAQs, regulamentos e preçários da sua organização num assistente para o seu site.
              Responde só com base nesses documentos e mostra sempre de onde vem cada resposta.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <OpenDemoButton className="ft-btn-cta">
                <Icon name="chat" size={18} />Experimentar o assistente
              </OpenDemoButton>
              <a href="#como-funciona" className={buttonClass("secondary", "md", "no-underline")}>Ver como funciona</a>
            </div>
          </div>
          <figure className="m-0 justify-self-center lg:justify-self-end">
            <div inert>
              <ChatWidget title="Hotel Atlântico" messages={heroConversation} readOnly className="!w-[360px] max-w-full" />
            </div>
            <figcaption className="caption mt-3 text-center text-ink-muted">Exemplo: o widget no site de um hotel</figcaption>
          </figure>
        </section>

        {/* Problema */}
        <section aria-labelledby="problema" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <SectionHeading id="problema" eyebrow="O problema" title="Perguntas repetidas, respostas que tardam" text="As respostas já existem nos seus documentos. O difícil é chegar a elas a tempo." />
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
              {problems.map((p) => (
                <li key={p.title} className="rounded-md border border-line bg-surface-raised p-6">
                  <Icon name={p.icon} className="text-ink-muted" />
                  <h3 className="h2 m-0 mt-4">{p.title}</h3>
                  <p className="body m-0 mt-2 text-ink-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Como funciona */}
        <section aria-labelledby="como-funciona" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <SectionHeading id="como-funciona" eyebrow="Como funciona" title="Do documento ao assistente em minutos" />
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
              <ol className="m-0 grid list-none gap-6 p-0">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="h3 grid h-10 w-10 flex-none place-items-center rounded-full border border-line-strong text-ink-muted">{i + 1}</span>
                    <div>
                      <h3 className="h2 m-0">{s.title}</h3>
                      <p className="body m-0 mt-1 text-ink-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="overflow-hidden rounded-lg border border-line bg-surface-raised">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="label text-ink-muted">Incorporar no site</span>
                  <span className="caption rounded-sm bg-success-soft px-2 py-0.5 text-success">Assistente publicado</span>
                </div>
                <pre className="code m-0 overflow-x-auto bg-surface-sunken p-4 text-ink"><code>{`<script
  src="https://fonti.pt/widget.js"
  data-assistente="hotel-atlantico"
  defer
></script>`}</code></pre>
                <p className="body-sm m-0 px-4 py-3 text-ink-muted">Cole antes de <code className="code text-ink">&lt;/body&gt;</code>. O botão do assistente aparece no canto inferior direito.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vantagens */}
        <section aria-labelledby="vantagens" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <SectionHeading id="vantagens" eyebrow="Porquê o Fonti" title="Não é um chatbot genérico" text="Ao contrário do ChatGPT ou de um chatbot comum, o Fonti responde só com base nos documentos da sua organização e está pronto a integrar no seu site." />
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="flex flex-col rounded-md border border-line bg-surface-raised p-6 lg:row-span-2">
                <Icon name="file" className="text-source" />
                <h3 className="h2 m-0 mt-4">Cada resposta cita a fonte</h3>
                <p className="body m-0 mt-2 text-ink-muted">O assistente indica o documento e a página de onde tirou a resposta. O cliente confia, e a sua equipa pode verificar.</p>
                <div className="mt-6 flex flex-col gap-2 rounded-md bg-surface-sunken p-4 lg:mt-auto">
                  <p className="body-sm m-0">A inscrição custa 120 € por semestre, com desconto de 10% para irmãos.</p>
                  <div className="flex flex-wrap gap-1">
                    <SourceChip document="Regulamento de propinas 2026/27" page={3} />
                  </div>
                </div>
              </div>
              {differentiators.map((d) => (
                <div key={d.title} className="rounded-md border border-line bg-surface-raised p-6">
                  <Icon name={d.icon} className="text-primary-text" />
                  <h3 className="h2 m-0 mt-4">{d.title}</h3>
                  <p className="body m-0 mt-2 text-ink-muted">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Para quem */}
        <section aria-labelledby="para-quem" className="bg-primary-soft">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <SectionHeading id="para-quem" eyebrow="Para quem" title="Feito para quem tem muita documentação" text="Começamos pelos setores onde as mesmas perguntas chegam todos os dias." />
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
              {sectors.map((s) => (
                <li key={s.title} className="rounded-md border border-line bg-surface-raised p-6">
                  <Icon name={s.icon} className="text-primary-text" />
                  <h3 className="h2 m-0 mt-4">{s.title}</h3>
                  <p className="body m-0 mt-2">{s.text}</p>
                  <p className="body-sm m-0 mt-4 text-ink-muted">{s.examples}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Roadmap */}
        <section aria-labelledby="produto" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <SectionHeading id="produto" eyebrow="O que vem aí" title="Começamos pelo widget" text="Cada fase aproveita a anterior." />
            <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
              {roadmap.map((r) => (
                <li key={r.title} className={`rounded-md border p-6 ${r.current ? "border-primary bg-surface-raised" : "border-line bg-surface-raised"}`}>
                  <span className={`caption inline-block rounded-sm px-2 py-0.5 ${r.current ? "bg-primary-soft text-primary-text" : "bg-surface-sunken text-ink-muted"}`}>{r.badge}</span>
                  <h3 className="h2 m-0 mt-4">{r.title}</h3>
                  <p className="body m-0 mt-2 text-ink-muted">{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_2fr] lg:py-24">
            <div>
              <SectionHeading id="faq" eyebrow="Perguntas" title="Perguntas frequentes" />
              <p className="body m-0 -mt-6 text-ink-muted">
                Não encontra o que procura? Pergunte ao{" "}
                <OpenDemoButton variant="secondary" className="!h-auto !border-0 !bg-transparent !p-0 !text-primary-text underline">assistente de demonstração</OpenDemoButton>.
              </p>
            </div>
            <Faq />
          </div>
        </section>

        {/* Acesso */}
        <section aria-labelledby="acesso-titulo" id="acesso" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
            <div>
              <SectionHeading id="acesso-titulo" eyebrow="Acesso antecipado" title="Seja dos primeiros a usar o Fonti" text="O widget fica disponível no início de janeiro de 2027. Deixe o seu contacto e falamos consigo antes do lançamento." />
            </div>
            <div className="rounded-lg border border-line bg-surface-raised p-6 sm:p-8">
              <Waitlist />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Wordmark />
          <p className="body-sm m-0 text-ink-muted">© 2026 Fonti. Assistentes que respondem com base nos seus documentos.</p>
        </div>
      </footer>
    </DemoProvider>
  );
}
