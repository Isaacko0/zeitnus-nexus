-- Zeitnus — esquema del ecosistema (contribuciones, asamblea, votos)
-- Cloud: base de datos gestionada. RLS + GRANTs por rol en cada tabla pública.

create type public.app_decision_estado as enum (
  'en debate', 'en votacion', 'aprobada', 'rechazada'
);

create type public.app_voto as enum (
  'a favor', 'en contra', 'abstencion'
);

-- ─────────────────────────── Contribuciones (CaaS: AUT × CDS) ───────────────────────────
create table public.contribuciones (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  aut numeric(8,2) not null default 0,   -- Autotrofia: aporte autónomo
  cds numeric(8,2) not null default 0,   -- Compromiso sostenido
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

alter table public.contribuciones enable row level security;

create policy "contrib read own"   on public.contribuciones
  for select to authenticated using (auth.uid() = user_id);
create policy "contrib insert own" on public.contribuciones
  for insert to authenticated with check (auth.uid() = user_id);
create policy "contrib update own" on public.contribuciones
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "contrib delete own" on public.contribuciones
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.contribuciones to authenticated;
grant all on public.contribuciones to service_role;

-- trigger de updated_at (función estándar)
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger contribuciones_updated_at
  before update on public.contribuciones
  for each row execute function public.set_updated_at();

-- ─────────────────────────── Decisiones de la asamblea HSCSG ───────────────────────────
create table public.decisiones (
  id int generated always as identity primary key,
  codigo text not null unique,
  titulo text not null,
  estado public.app_decision_estado not null default 'en votacion',
  created_at timestamptz not null default now()
);

alter table public.decisiones enable row level security;
-- Las decisiones son legibles por toda la base autenticada; la escritura es de service_role.
create policy "decisiones read" on public.decisiones
  for select to authenticated using (true);

grant select on public.decisiones to authenticated;
grant all on public.decisiones to service_role;

-- ─────────────────────────── Votos soberanos ───────────────────────────
create table public.votos (
  id bigint generated always as identity primary key,
  decision_id int not null references public.decisiones(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  voto public.app_voto not null,
  created_at timestamptz not null default now(),
  unique (decision_id, user_id)
);

alter table public.votos enable row level security;
-- Los recuentos de quórum son públicos a la base; cada uno escribe solo su propio voto.
create policy "votos read own scope" on public.votos
  for select to authenticated using (true);
create policy "votos insert own" on public.votos
  for insert to authenticated with check (auth.uid() = user_id);
create policy "votos update own" on public.votos
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "votos delete own" on public.votos
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.votos to authenticated;
grant all on public.votos to service_role;

-- ─────────────────────────── Seed: decisiones demo de la asamblea ───────────────────────────
insert into public.decisiones (codigo, titulo, estado) values
  ('D-08', 'Ajuste compuerta A_min del IAL',            'en votacion'),
  ('D-07', 'Ampliación Fondo Alimentación a 52%',        'aprobada'),
  ('D-06', 'Nueva línea de negocio G (Urbion)',          'en debate'),
  ('D-05', 'Congelar vesting ZNU trimestre',             'aprobada');