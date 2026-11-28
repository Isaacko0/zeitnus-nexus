import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { GitBranch, UserMinus, UserPlus, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/delegacion")({
  head: () => ({
    meta: [
      { title: "Delegación de Poder — Zeitnus" },
      {
        name: "description",
        content:
          "Democracia líquida local: delega tu voto de convicción por dominio en un experto del nodo, revoca y consulta la influencia agregada.",
      },
      { property: "og:title", content: "Delegación de Poder — Zeitnus" },
      {
        property: "og:description",
        content:
          "Delegación líquida por dominio: árbol de delegaciones, expertos e influencia agregada en el ecosistema Zeitnus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Delegacion,
});

type DomainKey =
  | "ALIM"
  | "ENER"
  | "SALU"
  | "HABI"
  | "PROD"
  | "COMU"
  | "REDES"
  | "FINA"
  | "TRANSVERSAL"
  | "GOV"
  | "JUST"
  | "CDS";

const DOMAINS: DomainKey[] = [
  "ALIM",
  "ENER",
  "SALU",
  "HABI",
  "PROD",
  "COMU",
  "REDES",
  "FINA",
  "TRANSVERSAL",
  "GOV",
  "JUST",
  "CDS",
];

type Edge = { from: string; to: string; domain: DomainKey; weight: number };

const MIEMBROS = ["Isaac Ko", "Luz", "Ada", "Mateo", "Zara", "Beto"];

/** Árbol de delegaciones agrupadas por dominio. */
function arbol(edges: Edge[]): Record<string, Edge[]> {
  const t: Record<string, Edge[]> = {};
  for (const e of edges) (t[e.domain] ??= []).push(e);
  return t;
}

/** Influencia agregada: peso total recibido por experto y dominio. */
function influencia(edges: Edge[], experto: string): Record<string, number> {
  const inf: Record<string, number> = {};
  for (const e of edges) {
    if (e.to === experto) inf[e.domain] = (inf[e.domain] ?? 0) + e.weight;
  }
  return inf;
}

function Delegacion() {
  const [edges, setEdges] = useState<Edge[]>([
    { from: "Ada", to: "Isaac Ko", domain: "ENER", weight: 1 },
    { from: "Mateo", to: "Zara", domain: "JUST", weight: 1 },
  ]);
  const [from, setFrom] = useState<string>(MIEMBROS[0] ?? "");
  const [to, setTo] = useState<string>(MIEMBROS[1] ?? "");
  const [domain, setDomain] = useState<DomainKey>("ALIM");

  const tree = arbol(edges);
  const expertos = Array.from(new Set(edges.map((e) => e.to)));

  const delegar = () => {
    if (from === to) return;
    const f = from;
    const t = to;
    setEdges((prev) => [
      ...prev.filter((e) => !(e.from === f && e.domain === domain)),
      { from: f, to: t, domain, weight: 1 },
    ]);
  };

  const revocar = (quien: string, dom: DomainKey) =>
    setEdges((prev) => prev.filter((e) => !(e.from === quien && e.domain === dom)));

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <Link
        to="/dashboard"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al panel
      </Link>

      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <GitBranch className="h-5 w-5" />
        </span>
        <h1 className="font-display text-3xl sm:text-4xl">Delegación de Poder</h1>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Democracia líquida local: delega tu voto de convicción en un dominio a un experto del nodo.
        Una sola delegación por dominio (reemplaza la previa). Isomorfo a AuroraGov + Symbiosky.
      </p>

      {/* Stats */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ["Delegaciones", String(edges.length), "text-primary"],
          ["Dominios activos", String(Object.keys(tree).length), "text-accent-foreground"],
          ["Expertos", String(expertos.length), "text-secondary"],
          ["Miembros", String(MIEMBROS.length), "text-gold"],
        ].map(([label, value, color]) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-5">
            <p className={`font-display text-3xl ${color}`}>{value}</p>
            <p className="mt-1 text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
          </div>
        ))}
      </div>

      {/* Delegar poder */}
      <section className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-display text-xl">Delegar poder</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-label="Miembro que delega"
            className="rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
          >
            {MIEMBROS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-label="Experto receptor"
            className="rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
          >
            {MIEMBROS.filter((m) => m !== from).map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value as DomainKey)}
            aria-label="Dominio"
            className="rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
          >
            {DOMAINS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <button
            onClick={delegar}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <UserPlus className="h-4 w-4" />
            Delegar
          </button>
        </div>
      </section>

      {/* Árbol + influencia */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Árbol de delegación por dominio</h2>
          {edges.length === 0 && (
            <p className="mt-4 rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
              Aún no hay delegaciones. El nodo decide por convicción directa de cada miembro.
            </p>
          )}
          <div className="mt-4 space-y-4">
            {DOMAINS.filter((d) => (tree[d] ?? []).length).map((d) => (
              <div key={d}>
                <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  {d}
                </span>
                <div className="mt-1.5 space-y-1">
                  {tree[d]!.map((e) => (
                    <div
                      key={`${e.from}-${e.to}-${e.domain}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted-foreground">
                        {e.from} → <strong className="text-foreground">{e.to}</strong>{" "}
                        <span className="text-xs">(w {e.weight})</span>
                      </span>
                      <button
                        onClick={() => revocar(e.from, e.domain)}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <UserMinus className="h-3 w-3" />
                        revocar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Influencia agregada de expertos</h2>
          {expertos.length === 0 && (
            <p className="mt-4 rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
              Nadie delega aún. Los expertos ganan influencia solo al recibir delegación.
            </p>
          )}
          <div className="mt-4 space-y-3">
            {expertos.map((ex) => {
              const inf = influencia(edges, ex);
              return (
                <div key={ex} className="rounded-xl border border-border p-3">
                  <p className="text-sm font-medium text-foreground">{ex}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {Object.entries(inf).map(([dom, w]) => (
                      <span
                        key={dom}
                        className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                      >
                        {dom}: {w}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
