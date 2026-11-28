-- Endurece la funcion de trigger set_updated_at: search_path fijo y
-- revoca EXECUTE de roles que no la invocan (anon/public). El trigger la
-- dispara en inserts/updates de contribuciones hechas por authenticated,
-- asi que se mantiene EXECUTE para authenticated y service_role.

alter function public.set_updated_at() set search_path = public, pg_temp;

revoke execute on function public.set_updated_at() from public, anon;