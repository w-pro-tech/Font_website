"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/fonti";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) ?? "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("fonti-theme", next); } catch {}
    setTheme(next);
  }

  const label = theme === "light" ? "Mudar para o tema escuro" : "Mudar para o tema claro";
  return (
    <button type="button" className="ft-icon-btn" onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === "light" ? "moon" : "sun"} size={18} />
    </button>
  );
}

/** Corre antes da pintura: usa a escolha guardada ou a preferência do sistema operativo. */
export const themeScript = `(function(){try{var t=localStorage.getItem('fonti-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;
