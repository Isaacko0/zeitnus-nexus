import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Landmark, Leaf, ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Acceso — Zeitnus" },
      {
        name: "description",
        content:
          "Entra a la asamblea HSCSG: registra tu contribución (AUT × CDS) y vota las decisiones soberanas del ecosistema Zeitnus.",
      },
      { property: "og:title", content: "Acceso — Zeitnus" },
      {
        property: "og:description",
        content: "Entra a la asamblea HSCSG y participa del ecosistema cooperativo Zeitnus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [modo, setModo] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      if (modo === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) {
          toast.success("Bienvenida al común. Sesión iniciada.");
          navigate({ to: "/dashboard" });
        } else {
          toast.success("Cuenta creada. Revisa tu correo para confirmar el acceso.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Sesión iniciada");
        navigate({ to: "/dashboard" });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo completar la autenticación");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="relative overflow-hidden bg-forest text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--gold) 0, transparent 40%), radial-gradient(circle at 80% 70%, var(--emerald) 0, transparent 45%)",
        }}
      />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16 sm:px-6">
        <Link to="/" className="mb-8 flex items-center gap-2.5 self-start">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-forest">
            <Landmark className="h-5 w-5" />
          </span>
          <span className="font-display text-3xl tracking-tight">Zeitnus</span>
        </Link>

        <div className="rounded-2xl border border-cream/15 bg-forest-deep p-8">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
            <Leaf className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-display text-3xl">
            {modo === "signin" ? "Entra al común" : "Únete al común"}
          </h1>
          <p className="mt-2 text-sm text-cream/60">
            {modo === "signin"
              ? "Tu sesión te da voz en la asamblea y peso de contribución."
              : "Crea tu cuenta para registrar AUT × CDS y votar decisiones soberanas."}
          </p>

          <form onSubmit={enviar} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wide text-cream/70 uppercase">
                Correo
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contribuyente@comun.eco"
                className="w-full rounded-lg border border-cream/20 bg-forest px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wide text-cream/70 uppercase">
                Contraseña
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-cream/20 bg-forest px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {cargando ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {modo === "signin" ? "Entrar" : "Crear cuenta"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setModo(modo === "signin" ? "signup" : "signin")}
            className="mt-5 w-full text-center text-xs text-cream/60 underline-offset-4 hover:text-gold hover:underline"
          >
            {modo === "signin"
              ? "¿Sin cuenta todavía? Regístra tu contribución."
              : "¿Ya contribuyes? Entra con tu cuenta."}
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-cream/40">
          Acceso por contribución (CaaS) — email y contraseña. Sin mercado, sin racionamiento.
        </p>
      </div>
    </div>
  );
}
