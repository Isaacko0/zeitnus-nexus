import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  Landmark,
  Coins,
  Sprout,
  Users,
  Scale,
  Leaf,
  Wallet,
  ArrowUpRight,
  CircleDot,
  Activity,
  HandHeart,
  TrendingUp,
  LogIn,
  Loader2,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { getEstadoEcosistema, guardarContribucion, votarDecision } from "@/lib/zeitnus.functions";
import type { EstadoEcosistema, OpcionVoto } from "@/lib/zeitnus.server";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Panel de Operaciones — Zeitnus" },
      {
        name: "description",
        content:
          "Estado operativo del ecosistema Zeitnus: tu contribución AUT × CDS, votos en la asamblea HSCSG, tres fondos, líneas de negocio A–F e índice IAL.",
      },
      { property: "og:title", content: "Panel de Operaciones — Zeitnus" },
      {
        property: "og:description",
        content:
          "Estado operativo del ecosistema Zeitnus: contribución, asamblea, tres fondos e índice IAL.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

/* ---------- Estructura arquitectónica del ecosistema (fija) ---------- */

const fondos = [
  {
    nombre: "Fondo Memoria",
    pct: 15,
    valor: "128.4k ZNU",
    icon: Landmark,
    color: "text-chart-1",
  },
  {
    nombre: "Fondo Alimentación",
    pct: 50,
    valor: "428.1k ZNU",
    icon: Sprout,
    color: "text-chart-2",
  },
  {
    nombre: "Cuidado Preventivo",
    pct: 35,
    valor: "299.7k ZNU",
    icon: HandHeart,
    color: "text-chart-3",
  },
];

const flujosUHI = [
  { nombre: "Automatización logística", valor: 18.2 },
  { nombre: "Crecimiento GDP", valor: 12.7 },
  { nombre: "Dividendos TQ", valor: 9.4 },
  { nombre: "Crédito mutuo", valor: 7.1 },
  { nombre: "Coins sociales", valor: 5.8 },
  { nombre: "Licencias OAD", valor: 4.3 },
  { nombre: "Excedente asambleario", valor: 3.6 },
  { nombre: "Fondo federado", valor: 2.9 },
  { nombre: "Decay Presence/Sweat", valor: 2.2 },
];

const lineas = [
  { codigo: "A", nombre: "Vesting ZNU", estado: "Activa", progreso: 72 },
  { codigo: "B", nombre: "Crédito Mutuo", estado: "Activa", progreso: 58 },
  { codigo: "C", nombre: "Proyectos Tekitl", estado: "Activa", progreso: 44 },
  { codigo: "D", nombre: "Orquestación", estado: "Piloto", progreso: 26 },
  { codigo: "E", nombre: "Colaberry", estado: "Piloto", progreso: 19 },
  { codigo: "F", nombre: "Autómata Soberano", estado: "Activa", progreso: 63 },
];

const ial = {
  A: { label: "Autotrofia", valor: 0.82 },
  D: { label: "Destrabajo", valor: 0.71 },
  L: { label: "Lujo ético", valor: 0.64 },
  T: { label: "Transgeneracional", valor: 0.88 },
};

function ialTotal() {
  const vals = Object.values(ial).map((v) => v.valor);
  const prod = vals.reduce((a, b) => a * b, 1);
  return Math.pow(prod, 1 / vals.length);
}

const OPCIONES: OpcionVoto[] = ["a favor", "en contra", "abstencion"];

/* ------------------------------ Componentes ------------------------------ */

function StatCard({
  icon: Icon,
  label,
  valor,
  delta,
}: {
  icon: typeof Coins;
  label: string;
  valor: string;
  delta?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        {delta && (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-2.5 py-1 text-xs font-medium text-secondary">
            <TrendingUp className="h-3 w-3" />
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-3xl">{valor}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function Panel({ session }: { session: Session }) {
  const fetchEstado = useServerFn(getEstadoEcosistema);
  const guardar = useServerFn(guardarContribucion);
  const votar = useServerFn(votarDecision);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["zeitnus-estado"],
    queryFn: fetchEstado,
  });

  const [aut, setAut] = useState(0);
  const [cds, setCds] = useState(0);

  useEffect(() => {
    if (data?.contribucion) {
      setAut(data.contribucion.aut);
      setCds(data.contribucion.cds);
    }
  }, [data?.contribucion]);

  const mContrib = useMutation({
    mutationFn: (vars: { aut: number; cds: number }) => guardar({ data: vars }),
    onSuccess: () => {
      refetch();
      toast.success("Contribución registrada en la asamblea.");
    },
    onError: (e: unknown) =>
      toast.error(e instanceof Error ? e.message : "No se pudo registrar la contribución."),
  });

  const mVoto = useMutation({
    mutationFn: (vars: { decisionId: number; voto: OpcionVoto }) => votar({ data: vars }),
    onSuccess: () => {
      refetch();
      toast.success("Voto soberano registrado.");
    },
    onError: (e: unknown) =>
      toast.error(e instanceof Error ? e.message : "No se pudo registrar el voto."),
  });

  const estado: EstadoEcosistema | undefined = data;
  const total = ialTotal();
  const banda =
    total > 0.7 ? "Longevo" : total > 0.4 ? "Estable" : total > 0.2 ? "Frágil" : "Crítico";
  const misVotos = estado?.decisiones.filter((d) => d.miVoto).length ?? 0;

  if (isLoading || !estado) {
    return (
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-24 sm:px-6">
        <Loader2 className="h-7 w-7 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Encabezado */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium tracking-widest text-accent-foreground uppercase">
            <CircleDot className="h-3 w-3" />
            v-CARMIS · Activo
          </p>
          <h1 className="font-display text-4xl sm:text-5xl">Panel de Operaciones</h1>
          <p className="mt-2 text-muted-foreground">
            Estado en vivo del ecosistema — sesión de{" "}
            <span className="font-medium text-foreground">{session.user.email}</span>.
          </p>
        </div>
        <button
          onClick={async () => {
            await supabase.auth.signOut();
            refetch();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Cerrar sesión
        </button>
      </div>

      {/* KPIs reales */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Sprout}
          label="Tu Autotrofia (AUT)"
          valor={estado.contribucion ? `${estado.contribucion.aut}` : "0"}
        />
        <StatCard
          icon={HandHeart}
          label="Tu Compromiso (CDS)"
          valor={estado.contribucion ? `${estado.contribucion.cds}` : "0"}
        />
        <StatCard
          icon={Scale}
          label="Decisiones en asamblea"
          valor={`${estado.decisiones.length}`}
        />
        <StatCard
          icon={Check}
          label="Tus votos emitidos"
          valor={`${misVotos}`}
          delta={`${estado.totalVotos} totales`}
        />
      </div>

      {/* Bento principal */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Contribución CaaS */}
        <section className="rounded-2xl border border-border bg-card p-7 lg:col-span-2">
          <h2 className="mb-6 flex items-center gap-2 font-display text-2xl">
            <Wallet className="h-5 w-5 text-secondary" />
            Tu contribución — AUT × CDS
          </h2>
          <p className="mb-5 text-sm text-muted-foreground">
            El acceso es por aporte, no por precio. Registra tu autotrofia (AUT) y tu compromiso
            sostenido (CDS); el peso define tu dividendo TQ.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Autotrofia (AUT)
              </span>
              <input
                type="number"
                min={0}
                max={100}
                value={aut}
                onChange={(e) => setAut(Number(e.target.value))}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Compromiso sostenido (CDS)
              </span>
              <input
                type="number"
                min={0}
                max={100}
                value={cds}
                onChange={(e) => setCds(Number(e.target.value))}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              onClick={() => mContrib.mutate({ aut, cds })}
              disabled={mContrib.isPending}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {mContrib.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Coins className="h-4 w-4" />
              )}
              Registrar contribución
            </button>
            <span className="text-sm text-muted-foreground">
              Peso actual:{" "}
              <span className="font-medium text-foreground">
                {estado.contribucion
                  ? (estado.contribucion.aut * estado.contribucion.cds).toFixed(2)
                  : "0"}{" "}
                AUT·CDS
              </span>
            </span>
          </div>
        </section>

        {/* IAL */}
        <section className="rounded-2xl border border-border bg-forest p-7 text-cream">
          <h2 className="flex items-center gap-2 font-display text-2xl">
            <Leaf className="h-5 w-5 text-gold" />
            Índice IAL
          </h2>
          <p className="mt-6 font-display text-6xl text-gold">{total.toFixed(2)}</p>
          <p className="mt-1 text-sm text-cream/60">Banda: {banda}</p>
          <div className="mt-6 space-y-3">
            {Object.entries(ial).map(([k, v]) => (
              <div key={k}>
                <div className="flex justify-between text-xs text-cream/70">
                  <span>
                    {k} · {v.label}
                  </span>
                  <span>{v.valor.toFixed(2)}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream/15">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${v.valor * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tres fondos */}
        <section className="rounded-2xl border border-border bg-card p-7 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-2xl">
              <Sprout className="h-5 w-5 text-secondary" />
              Tres Fondos — reparto 15/50/35
            </h2>
            <span className="text-sm text-muted-foreground">857.2k ZNU total</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {fondos.map((f) => (
              <div key={f.nombre} className="rounded-xl border border-border bg-background p-5">
                <f.icon className={`h-5 w-5 ${f.color}`} />
                <p className="mt-3 font-display text-2xl">{f.pct}%</p>
                <p className="text-sm font-medium">{f.nombre}</p>
                <p className="mt-1 text-xs text-muted-foreground">{f.valor}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-secondary"
                    style={{ width: `${f.pct * 2}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Asamblea — decisiones + votos reales */}
        <section className="rounded-2xl border border-border bg-card p-7 lg:col-span-3">
          <h2 className="mb-6 flex items-center gap-2 font-display text-2xl">
            <Scale className="h-5 w-5 text-secondary" />
            Asamblea HSCSG — decisiones soberanas
          </h2>
          <ul className="divide-y divide-border">
            {estado.decisiones.map((d) => {
              const cerrada = d.estado === "aprobada" || d.estado === "rechazada";
              return (
                <li key={d.id} className="py-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-display text-lg text-gold">{d.codigo}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{d.titulo}</p>
                      <p className="text-xs text-muted-foreground">
                        {d.votos} voto{d.votos === 1 ? "" : "s"} · {d.estado}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                        d.estado === "aprobada"
                          ? "bg-secondary/10 text-secondary"
                          : d.estado === "en votacion"
                            ? "bg-gold/15 text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {d.estado}
                    </span>
                  </div>
                  {!cerrada && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {OPCIONES.map((op) => {
                        const activo = d.miVoto === op;
                        return (
                          <button
                            key={op}
                            onClick={() => mVoto.mutate({ decisionId: d.id, voto: op })}
                            disabled={mVoto.isPending}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors disabled:opacity-60 ${
                              activo
                                ? "bg-secondary text-secondary-foreground"
                                : "border border-border bg-background text-foreground hover:border-gold/50"
                            }`}
                          >
                            {activo && <Check className="h-3 w-3" />}
                            {op}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Flujos UHI */}
        <section className="rounded-2xl border border-border bg-card p-7">
          <h2 className="mb-6 flex items-center gap-2 font-display text-2xl">
            <Coins className="h-5 w-5 text-secondary" />
            Flujos UHI
          </h2>
          <ul className="space-y-3">
            {flujosUHI.map((f) => (
              <li key={f.nombre} className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-muted-foreground">{f.nombre}</span>
                <span className="font-medium whitespace-nowrap">{f.valor}k</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Líneas de negocio */}
        <section className="rounded-2xl border border-border bg-card p-7 lg:col-span-3">
          <h2 className="mb-6 flex items-center gap-2 font-display text-2xl">
            <Landmark className="h-5 w-5 text-secondary" />
            Líneas de negocio A–F
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lineas.map((l) => (
              <div
                key={l.codigo}
                className="group rounded-xl border border-border bg-background p-5 transition-colors hover:border-gold/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-gold/70">{l.codigo}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      l.estado === "Activa"
                        ? "bg-secondary/10 text-secondary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {l.estado}
                  </span>
                </div>
                <p className="mt-2 font-medium">{l.nombre}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all group-hover:bg-gold"
                      style={{ width: `${l.progreso}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{l.progreso}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
        <ArrowUpRight className="h-3.5 w-3.5" />
        Contribución y votos persistidos en Cloud. Fondos, flujos e índice IAL reflejan la
        arquitectura fija del ecosistema (v-CARMIS).
      </p>
    </div>
  );
}

function AuthGate() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-lg rounded-3xl border border-border bg-forest p-10 text-center text-cream">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
          <HandHeart className="h-6 w-6" />
        </span>
        <h1 className="mt-6 font-display text-3xl">La asamblea requiere tu firma</h1>
        <p className="mt-3 text-sm text-cream/70">
          Para registrar tu contribución (AUT × CDS) y votar las decisiones soberanas del ecosistema
          Zeitnus, entra con tu cuenta cooperativa.
        </p>
        <Link
          to="/auth"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-forest transition-transform hover:scale-[1.03]"
        >
          <LogIn className="h-4 w-4" />
          Entrar al panel
        </Link>
      </div>
    </div>
  );
}

function Dashboard() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (session === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-gold" />
      </div>
    );
  }
  if (!session) return <AuthGate />;
  return <Panel session={session} />;
}
