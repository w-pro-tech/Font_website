import { useId, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Mensagem de erro; substitui o hint e marca o campo como inválido. */
  error?: string;
}

export function Input({ label, hint, error, className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  return (
    <div className={["ft-field", className].filter(Boolean).join(" ")}>
      {label ? <label className="ft-label" htmlFor={inputId}>{label}</label> : null}
      <input
        {...rest}
        id={inputId}
        className={["ft-input", error && "ft-input-error"].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? hintId : undefined}
      />
      {error ? <p id={hintId} className="ft-hint ft-hint-error">{error}</p>
        : hint ? <p id={hintId} className="ft-hint">{hint}</p> : null}
    </div>
  );
}
