import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Scale,
  Coins,
  Sprout,
  Users,
  Layers,
  HandHeart,
  Landmark,
  Compass,
  ShieldCheck,
  Wallet,
  Network,
  Leaf,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zeitnus — Firma de Operaciones Ecotómicas" },
      {
        name: "description",
        content:
          "Cooperativa post-monetaria regenerativa: gobernanza asamblearia HSCSG, motor TQ/UHI, tres fondos, líneas de negocio A–F y estado v-CARMIS.",
      },
      { property: "og:title", content: "Zeitnus — Firma de Operaciones Ecotómicas" },
      {
        property: "og:description",
        content:
          "Cooperativa post-monetaria regenerativa: gobernanza HSCSG, motor TQ/UHI, tres fondos y líneas de negocio A–F.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const pilares = [
  {
    icon: Scale,
    titulo: "Gobernanza HSCSG",
    desc: "Asamblea soberana con decisiones D1–D8, MJ Gate y parámetros mutables votados por la base.",
  },
  {
    icon: Coins,
    titulo: "Motor TQ / UHI",
    desc: "Simulador determinista de 9 flujos de ingreso, dividendos TQ y política de desdemonetización.",
  },
  {
    icon: Sprout,
    titulo: "Tres Fondos",
    desc: "Repartición 15/50/35 entre Memoria, Alimentación y Cuidado Preventivo — herencias separadas.",
  },
  {
    icon: Layers,
    titulo: "Arquitectura ALRAC",
    desc: "Cinco capas: sustrato material, contribución, gobernanza, métricas regenerativas y transgeneracionalidad.",
  },
  {
    icon: HandHeart,
    titulo: "CaaS",
    desc: "Acceso por contribución AUT × CDS — sin precio, sin mercado: la puerta es aportar.",
  },
  {
    icon: Leaf,
    titulo: "Índice IAL",
    desc: "Autotrofia, destrabajo, lujo ético y transgeneracionalidad en una media geométrica auditable.",
  },
];

const lineas = [
  { codigo: "A", nombre: "Vesting ZNU", desc: "Vesting inmutable de participación cooperativa." },
  { codigo: "B", nombre: "Crédito Mutuo", desc: "Red de crédito mutuo ZNU estilo Trustlines." },
  { codigo: "C", nombre: "Proyectos Tekitl", desc: "Proyectos con coins sociales y portafolio." },
  { codigo: "D", nombre: "Orquestación", desc: "Control plane de agentes de contribución." },
  { codigo: "E", nombre: "Colaberry", desc: "Agente de recursos humanos y colaboraciones." },
  { codigo: "F", nombre: "Autómata Soberano", desc: "Supervivencia por base material verificada." },
];

const pasos = [
  {
    n: "01",
    titulo: "Contribuye",
    desc: "Registra tu contribución (AUT) y tu compromiso sostenido (CDS) en la asamblea.",
    icon: HandHeart,
  },
  {
    n: "02",
    titulo: "Participa",
    desc: "Vota decisiones soberanas D1–D8 y tensiona parámetros en la asamblea HSCSG.",
    icon: Users,
  },
  {
    n: "03",
    titulo: "Recibe",
    desc: "Accede a los tres fondos y al dividendo TQ según tu peso de contribución.",
    icon: Wallet,
  },
  {
    n: "04",
    titulo: "Regenera",
    desc: "El excedente vuelve al ecosistema: sin unidad de cuenta, sin acumulación privada.",
    icon: Sprout,
  },
];

function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, var(--gold) 0, transparent 40%), radial-gradient(circle at 80% 70%, var(--emerald) 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-widest text-gold uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              v-CARMIS · Estado Activo
            </p>
            <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              La firma de operaciones{" "}
              <em className="gold-text not-italic underline decoration-gold/50 decoration-2 underline-offset-8">
                ecotómicas
              </em>{" "}
              del común.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/75">
              Zeitnus es una cooperativa post-monetaria: gobernanza asamblearia, acceso por
              contribución y excedente regenerativo. Ni mercado ni racionamiento — el común
              administrado con leyes materiales.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest transition-transform hover:scale-[1.03]"
              >
                Entrar al panel
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
              >
                <Network className="h-4 w-4" />
                Ver el repositorio
              </a>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 lg:grid-cols-4">
            {[
              ["5", "capas ALRAC"],
              ["9", "flujos UHI"],
              ["15/50/35", "reparto de fondos"],
              ["D1–D8", "decisiones soberanas"],
            ].map(([v, l]) => (
              <div key={l} className="bg-forest-deep px-6 py-7">
                <dt className="font-display text-3xl text-gold sm:text-4xl">{v}</dt>
                <dd className="mt-1 text-sm text-cream/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pilares — bento */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-widest text-secondary uppercase">
            Arquitectura
          </p>
          <h2 className="font-display text-4xl sm:text-5xl">Seis pilares, un solo organismo</h2>
          <p className="mt-4 text-muted-foreground">
            Cada pilar es un módulo operativo del ecosistema, documentado en especificaciones
            OpenSpec y verificado por la asamblea.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pilares.map((p, i) => (
            <article
              key={p.titulo}
              className={`group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-gold/20 group-hover:text-accent-foreground">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Líneas de negocio */}
      <section className="bg-forest py-24 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-widest text-gold uppercase">
              Líneas de negocio
            </p>
            <h2 className="font-display text-4xl sm:text-5xl">
              De la A a la F: dónde trabaja el común
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lineas.map((l) => (
              <article
                key={l.codigo}
                className="rounded-2xl border border-cream/15 bg-forest-deep p-7 transition-colors hover:border-gold/40"
              >
                <span className="font-display text-4xl text-gold/80">{l.codigo}</span>
                <h3 className="mt-3 font-display text-2xl">{l.nombre}</h3>
                <p className="mt-2 text-sm text-cream/60">{l.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo participar */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-widest text-secondary uppercase">
            Participación
          </p>
          <h2 className="font-display text-4xl sm:text-5xl">El ciclo del contribuyente</h2>
        </div>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pasos.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-border bg-card p-7">
              <span className="absolute top-6 right-6 font-display text-5xl text-gold/30">
                {s.n}
              </span>
              <s.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-display text-2xl">{s.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, var(--gold) 0, transparent 35%), radial-gradient(circle at 85% 80%, var(--emerald) 0, transparent 40%)",
            }}
          />
          <div className="relative">
            <Compass className="mx-auto mb-5 h-8 w-8 text-gold" />
            <h2 className="font-display text-4xl sm:text-5xl">
              El potencial del ecosistema, en una sola vista
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/75">
              Fondos, asamblea, dividendo TQ, líneas de negocio y métricas IAL — todo el estado
              operativo de Zeitnus en el panel de operaciones.
            </p>
            <Link
              to="/dashboard"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-forest transition-transform hover:scale-[1.03]"
            >
              Abrir el panel de operaciones
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
