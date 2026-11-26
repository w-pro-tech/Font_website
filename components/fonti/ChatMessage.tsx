import type { ReactNode } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { SourceChip, type SourceChipProps } from "./SourceChip";

export interface ChatMessageProps {
  role?: "user" | "assistant";
  /** Fontes da resposta (só no assistente; máximo 3). */
  sources?: SourceChipProps[];
  /** unanswered: o assistente não encontrou resposta nos documentos. */
  status?: "answered" | "unanswered";
  onHandoff?: () => void;
  children?: ReactNode;
}

export function ChatMessage({ role = "assistant", sources, status, onHandoff, children }: ChatMessageProps) {
  if (role === "user") {
    return <div className="ft-msg ft-msg-user"><div className="ft-bubble">{children}</div></div>;
  }
  const unanswered = status === "unanswered";
  return (
    <div className={["ft-msg ft-msg-assistant", unanswered && "ft-msg-unanswered"].filter(Boolean).join(" ")}>
      <div className="ft-bubble">
        <div>{children}</div>
        {sources?.length ? (
          <div className="ft-sources">
            {sources.slice(0, 3).map((s, i) => <SourceChip key={i} {...s} />)}
          </div>
        ) : null}
        {unanswered ? (
          <div className="ft-handoff">
            <Button variant="secondary" size="sm" onClick={onHandoff}>
              <Icon name="user" size={16} />Falar com a equipa
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
