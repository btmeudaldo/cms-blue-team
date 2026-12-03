begin;
set local lock_timeout = '5s';

-- Diapositivas completadas en orden dentro de una lección (3-dic-2026).
-- Antes, al volver a entrar, la posición se reconstruía repartiendo active_seconds entre las diapositivas:
-- el tiempo de más en una diapositiva (leer despacio, volver atrás) adelantaba y daba por cumplidas las siguientes.
-- null = sin dato (progreso anterior a esta migración): el reproductor sigue usando solo el tiempo.
-- No forma parte del registro académico (safe_payload no lo incluye): cambiarlo no genera evento de auditoría.
alter table public.user_lesson_progress
  add column completed_slides integer check (completed_slides between 0 and 2000);

create function learning_private.record_slide_progress(p_lesson_id uuid, p_completed_slides integer)
returns public.user_lesson_progress
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_progress public.user_lesson_progress;
begin
  if v_user is null then
    raise exception 'Unauthenticated' using errcode = '42501';
  end if;
  if p_completed_slides is null or p_completed_slides not between 0 and 2000 then
    raise exception 'Invalid slide progress' using errcode = '22023';
  end if;

  -- Igual que el registro de tiempo: solo alumnos matriculados en el curso de la lección.
  perform 1
  from public.lessons l join public.course_enrollments e on e.course_id = l.course_id
  where l.id = p_lesson_id and e.user_id = v_user;
  if not found then
    raise exception 'Lesson not available' using errcode = '42501';
  end if;

  -- Solo avanza: nunca se pierde una diapositiva ya completada.
  update public.user_lesson_progress
  set completed_slides = greatest(coalesce(completed_slides, 0), p_completed_slides)
  where user_id = v_user and lesson_id = p_lesson_id
  returning * into v_progress;
  if not found then
    raise exception 'Lesson was not started' using errcode = '22023';
  end if;
  return v_progress;
end;
$$;

create function public.save_slide_progress(p_lesson_id uuid, p_completed_slides integer)
returns public.user_lesson_progress language sql security invoker set search_path = '' as $$
  select learning_private.record_slide_progress(p_lesson_id, p_completed_slides);
$$;

revoke all on function learning_private.record_slide_progress(uuid, integer),
  public.save_slide_progress(uuid, integer) from public, anon, authenticated;
grant execute on function learning_private.record_slide_progress(uuid, integer),
  public.save_slide_progress(uuid, integer) to authenticated;

commit;
