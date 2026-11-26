import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: a ação principal (uma por ecrã) · secondary: predefinido · ghost: ações discretas · danger: apagar */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "sm";
}

export function buttonClass(variant: ButtonProps["variant"] = "secondary", size: ButtonProps["size"] = "md", extra?: string) {
  return ["ft-btn", `ft-btn-${variant}`, `ft-btn-${size}`, extra].filter(Boolean).join(" ");
}

export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} {...rest} className={buttonClass(variant, size, className)} />;
}
