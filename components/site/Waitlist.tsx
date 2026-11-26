"use client";

import { useState, type FormEvent } from "react";
import { Button, Icon, Input } from "@/components/fonti";

const sectors = [
  "Turismo",
  "Setor público",
  "Educação",
  "Banca e seguros",
  "Imobiliário",
  "Outro",
];

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [sector, setSector] = useState("");
  const [emailError, setEmailError] = useState<string>();
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Indique um email válido, por exemplo nome@organizacao.pt");
      return;
    }
    setEmailError(undefined);
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), organization: organization.trim(), sector }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Não foi possível enviar o pedido. Tente novamente.");
      setState({ kind: "done" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "Não foi possível enviar o pedido." });
    }
  }

  if (state.kind === "done") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-md bg-success-soft p-4 text-ink">
        <Icon name="check" className="mt-0.5 text-success" />
        <div>
          <p className="h3 m-0">Pedido recebido</p>
          <p className="body-sm m-0 text-ink-muted">Vamos contactá-lo antes do lançamento, em janeiro de 2027.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Input
        className="sm:col-span-2"
        label="Email"
        type="email"
        autoComplete="email"
        required
        placeholder="nome@organizacao.pt"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={emailError}
      />
      <Input
        label="Organização"
        autoComplete="organization"
        hint="Opcional"
        value={organization}
        onChange={(e) => setOrganization(e.target.value)}
      />
      <div className="ft-field">
        <label className="ft-label" htmlFor="waitlist-sector">Setor</label>
        <select id="waitlist-sector" className="ft-input" value={sector} onChange={(e) => setSector(e.target.value)}>
          <option value="">Escolha um setor</option>
          {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <p className="ft-hint">Opcional</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" variant="primary" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "A enviar…" : "Pedir acesso antecipado"}
        </Button>
        {state.kind === "error" ? <p role="alert" className="body-sm m-0 text-danger">{state.message}</p> : null}
      </div>
    </form>
  );
}
