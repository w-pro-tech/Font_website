"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChatMessage } from "./ChatMessage";
import { Icon } from "./Icon";
import type { SourceChipProps } from "./SourceChip";

export interface ChatWidgetMessage {
  role: "user" | "assistant";
  text: string;
  sources?: SourceChipProps[];
  status?: "answered" | "unanswered";
}

export interface ChatWidgetProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  messages?: ChatWidgetMessage[];
  /** Mostra o indicador "a escrever" no fim da conversa. */
  pending?: boolean;
  onSend?: (text: string) => void;
  onClose?: () => void;
  onHandoff?: () => void;
  /** Esconde a caixa de mensagem (pré-visualizações estáticas). */
  readOnly?: boolean;
  bodyMaxHeight?: number;
  className?: string;
  id?: string;
}

export function ChatWidget({
  title = "Assistente",
  subtitle = "Responde com base nos nossos documentos",
  placeholder = "Escreva a sua pergunta…",
  messages = [],
  pending = false,
  onSend,
  onClose,
  onHandoff,
  readOnly = false,
  bodyMaxHeight,
  className,
  id,
}: ChatWidgetProps) {
  const [text, setText] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el && !readOnly) el.scrollTop = el.scrollHeight;
  }, [messages.length, pending, readOnly]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    onSend?.(value);
    setText("");
  }

  return (
    <section id={id} className={["ft-widget", className].filter(Boolean).join(" ")} aria-label={`Assistente ${title}`}>
      <header className="ft-widget-head">
        <div className="ft-avatar" aria-hidden="true">{title.charAt(0)}</div>
        <div className="ft-widget-titles">
          <p className="ft-widget-title">{title}</p>
          <p className="ft-widget-sub">{subtitle}</p>
        </div>
        {onClose ? (
          <button type="button" className="ft-icon-btn" aria-label="Fechar" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        ) : null}
      </header>
      <div
        ref={bodyRef}
        className="ft-widget-body"
        style={bodyMaxHeight ? { maxHeight: bodyMaxHeight } : undefined}
        aria-live={readOnly ? undefined : "polite"}
      >
        {messages.map((m, i) => (
          <ChatMessage key={i} role={m.role} sources={m.sources} status={m.status} onHandoff={onHandoff}>
            {m.text}
          </ChatMessage>
        ))}
        {pending ? (
          <div className="ft-msg ft-msg-assistant">
            <div className="ft-bubble">
              <span className="ft-typing" aria-label="A escrever"><span /><span /><span /></span>
            </div>
          </div>
        ) : null}
      </div>
      {readOnly ? null : (
        <form className="ft-widget-compose" onSubmit={submit}>
          <input
            className="ft-input"
            placeholder={placeholder}
            aria-label="Mensagem"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="ft-send" aria-label="Enviar">
            <Icon name="send" size={18} />
          </button>
        </form>
      )}
      <p className="ft-widget-foot" style={readOnly ? { paddingTop: "var(--space-2)" } : undefined}>Com tecnologia Fonti</p>
    </section>
  );
}
