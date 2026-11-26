import type * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: a ação principal (uma por ecrã) · secondary: predefinido · ghost: ações discretas · danger: apagar */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Mensagem de erro; substitui o hint e marca o campo como inválido. */
  error?: string;
}
export declare function Input(props: InputProps): React.ReactElement;

export interface SourceChipProps {
  /** Nome do documento, como a organização o carregou. */
  document: string;
  page?: number | string;
  /** Ligação para abrir o documento no trecho citado. */
  href?: string;
}
export declare function SourceChip(props: SourceChipProps): React.ReactElement;

export interface ChatMessageProps {
  role?: 'user' | 'assistant';
  /** Fontes da resposta (só no assistente). */
  sources?: SourceChipProps[];
  /** unanswered: o assistente não encontrou resposta nos documentos. */
  status?: 'answered' | 'unanswered';
  onHandoff?: () => void;
  children?: React.ReactNode;
}
export declare function ChatMessage(props: ChatMessageProps): React.ReactElement;

export interface ChatWidgetMessage {
  role: 'user' | 'assistant';
  text: string;
  sources?: SourceChipProps[];
  status?: 'answered' | 'unanswered';
}
export interface ChatWidgetProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  messages?: ChatWidgetMessage[];
  onSend?: (text: string) => void;
  onClose?: () => void;
}
export declare function ChatWidget(props: ChatWidgetProps): React.ReactElement;

declare global {
  interface Window {
    Fonti: {
      Button: typeof Button;
      Input: typeof Input;
      SourceChip: typeof SourceChip;
      ChatMessage: typeof ChatMessage;
      ChatWidget: typeof ChatWidget;
    };
  }
}
