// Funciones de servidor del ecosistema Zeitnus.
// Modulo-scope: solo imports, tipos y declaraciones de server fn.
// Toda la logica vive en zeitnus.server.ts para que no viaje al bundle cliente.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { fetchEstado, upsertContribucion, registrarVoto } from "./zeitnus.server";

export const getEstadoEcosistema = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => fetchEstado(context.supabase, context.userId));

export const guardarContribucion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d) =>
    z
      .object({
        aut: z.number().min(0).max(100),
        cds: z.number().min(0).max(100),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) =>
    upsertContribucion(context.supabase, context.userId, data.aut, data.cds),
  );

export const votarDecision = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d) =>
    z
      .object({
        decisionId: z.number().int().positive(),
        voto: z.enum(["a favor", "en contra", "abstencion"]),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) =>
    registrarVoto(context.supabase, context.userId, data.decisionId, data.voto),
  );
