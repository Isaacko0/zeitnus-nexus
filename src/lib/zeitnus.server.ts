// Helpers de servidor del ecosistema Zeitnus.
// No importar directamente desde componentes: va junto a los *.functions.ts
// para que el compilador no arrastre logica de servidor al bundle del cliente.
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type OpcionVoto = "a favor" | "en contra" | "abstencion";

export type EstadoEcosistema = {
  contribucion: { aut: number; cds: number } | null;
  decisiones: Array<{
    id: number;
    codigo: string;
    titulo: string;
    estado: string;
    votos: number;
    miVoto: OpcionVoto | null;
  }>;
  totalVotos: number;
};

/** Lee el estado del ecosistema visible para la contribuyente firmada. */
export async function fetchEstado(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<EstadoEcosistema> {
  const [contrib, decs, todos, propios] = await Promise.all([
    supabase.from("contribuciones").select("aut,cds").eq("user_id", userId).maybeSingle(),
    supabase.from("decisiones").select("id,codigo,titulo,estado").order("id", { ascending: true }),
    supabase.from("votos").select("decision_id,voto"),
    supabase.from("votos").select("decision_id,voto").eq("user_id", userId),
  ]);

  if (contrib.error) throw contrib.error;
  if (decs.error) throw decs.error;
  if (todos.error) throw todos.error;
  if (propios.error) throw propios.error;

  const conteo = new Map<number, number>();
  for (const v of todos.data ?? []) {
    conteo.set(v.decision_id, (conteo.get(v.decision_id) ?? 0) + 1);
  }
  const miVoto = new Map<number, string>();
  for (const v of propios.data ?? []) {
    miVoto.set(v.decision_id, v.voto);
  }

  const decisiones = (decs.data ?? []).map((d) => ({
    id: d.id,
    codigo: d.codigo,
    titulo: d.titulo,
    estado: d.estado,
    votos: conteo.get(d.id) ?? 0,
    miVoto: (miVoto.get(d.id) as OpcionVoto) ?? null,
  }));

  return {
    contribucion: contrib.data
      ? { aut: Number(contrib.data.aut), cds: Number(contrib.data.cds) }
      : null,
    decisiones,
    totalVotos: (todos.data ?? []).length,
  };
}

/** Inserta o actualiza la propia contribucion (AUT x CDS). */
export async function upsertContribucion(
  supabase: SupabaseClient<Database>,
  userId: string,
  aut: number,
  cds: number,
): Promise<{ aut: number; cds: number }> {
  const { error } = await supabase
    .from("contribuciones")
    .upsert({ user_id: userId, aut, cds }, { onConflict: "user_id" });
  if (error) throw error;
  return { aut, cds };
}

/** Emite o cambia el voto propio sobre una decision de la asamblea. */
export async function registrarVoto(
  supabase: SupabaseClient<Database>,
  userId: string,
  decisionId: number,
  voto: OpcionVoto,
): Promise<{ decisionId: number; voto: OpcionVoto }> {
  const { error } = await supabase
    .from("votos")
    .upsert(
      { decision_id: decisionId, user_id: userId, voto },
      { onConflict: "decision_id,user_id" },
    );
  if (error) throw error;
  return { decisionId, voto };
}
