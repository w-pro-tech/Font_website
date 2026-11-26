"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ChatWidget, Icon, buttonClass, type ChatWidgetMessage } from "@/components/fonti";
import { answer, demoGreeting, demoSuggestions } from "@/lib/demo";

type DemoCtx = { open: boolean; setOpen: (v: boolean) => void };
const Ctx = createContext<DemoCtx | null>(null);

export function useDemo() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDemo fora de DemoProvider");
  return ctx;
}

/** Botão que abre o assistente de demonstração (o CTA do hero). */
export function OpenDemoButton({ children, className, variant = "primary" }: { children: ReactNode; className?: string; variant?: "primary" | "secondary" }) {
  const { setOpen } = useDemo();
  return (
    <button type="button" className={buttonClass(variant, "md", className)} onClick={() => setOpen(true)} aria-controls="demo-widget">
      {children}
    </button>
  );
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatWidgetMessage[]>([demoGreeting]);
  const [pending, setPending] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    else if (wasOpen.current) fabRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback((text: string) => {
    setMessages((m) => [...m, { role: "user", text }]);
    setPending(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, answer(text)]);
      setPending(false);
    }, 650);
  }, []);

  const handoff = useCallback(() => {
    setOpen(false);
    const form = document.getElementById("acesso");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.querySelector<HTMLInputElement>("#acesso input[type=email]")?.focus({ preventScroll: true }), 400);
  }, []);

  const onlyGreeting = messages.length === 1;

  return (
    <Ctx.Provider value={{ open, setOpen }}>
      {children}
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6 max-[480px]:left-4">
        {open ? (
          <div ref={panelRef} className="w-full sm:w-auto">
            <ChatWidget
              id="demo-widget"
              title="Fonti"
              subtitle="Demonstração · responde com base na visão geral do Fonti"
              messages={messages}
              pending={pending}
              onSend={send}
              onClose={() => setOpen(false)}
              onHandoff={handoff}
              bodyMaxHeight={380}
            />
            {onlyGreeting ? (
              <div className="mt-2 flex flex-wrap justify-end gap-2" aria-label="Sugestões de perguntas">
                {demoSuggestions.map((s) => (
                  <button key={s} type="button" className={buttonClass("secondary", "sm")} onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        <button
          ref={fabRef}
          type="button"
          className="ft-fab"
          aria-label={open ? "Fechar o assistente de demonstração" : "Abrir o assistente de demonstração"}
          aria-expanded={open}
          aria-controls="demo-widget"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "chat"} size={24} />
        </button>
      </div>
    </Ctx.Provider>
  );
}
