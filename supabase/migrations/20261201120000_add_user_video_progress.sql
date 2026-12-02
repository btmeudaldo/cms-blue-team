begin;
set local lock_timeout = '5s';

-- Visionado real de los vídeos embebidos en las lecciones (1-dic-2026).
-- Un bit por segundo del vídeo: 1 = ese segundo se reprodujo en la lección (no en youtube.com, ni saltando).
-- Permite conservar el visionado entre sesiones y dispositivos y dejar constancia de lo visto.
create table public.user_video_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  video_id text not null check (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  duration_seconds integer not null check (duration_seconds between 1 and 21600),
  watched bit varying (21600) not null,
  watched_seconds integer not null default 0 check (watched_seconds >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id, video_id),
  check (length(watched) = duration_seconds),
  check (watched_seconds <= duration_seconds)
);

alter table public.user_video_progress enable row level security;

-- Lectura: el propio alumno, y el personal que gestiona el curso (como user_lesson_progress).
create policy video_progress_scoped_read on public.user_video_progress for select to authenticated
  using (
    user_id = (select auth.uid()) or exists (
      select 1 from public.lessons l
      where l.id = user_video_progress.lesson_id
        and learning_private.can_manage_course(l.course_id)
    )
  );

-- Escritura solo mediante la función: nunca directamente desde el cliente.
revoke insert, update, delete on public.user_video_progress from anon, authenticated;
grant select on public.user_video_progress to authenticated;

create function learning_private.record_video_progress(
  p_lesson_id uuid,
  p_video_id text,
  p_duration_seconds integer,
  p_watched text
)
returns public.user_video_progress
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_content text;
  v_new bit varying;
  v_row public.user_video_progress;
begin
  if v_user is null then
    raise exception 'Unauthenticated' using errcode = '42501';
  end if;
  if p_video_id is null or p_video_id !~ '^[A-Za-z0-9_-]{11}$' then
    raise exception 'Invalid video' using errcode = '22023';
  end if;
  if p_duration_seconds is null or p_duration_seconds not between 1 and 21600
     or p_watched is null or p_watched !~ '^[01]+$' or length(p_watched) <> p_duration_seconds then
    raise exception 'Invalid watch data' using errcode = '22023';
  end if;

  -- Igual que el registro de tiempo: solo alumnos matriculados en el curso de la lección.
  select l.content_html into v_content
  from public.lessons l join public.course_enrollments e on e.course_id = l.course_id
  where l.id = p_lesson_id and e.user_id = v_user;
  if not found then
    raise exception 'Lesson not available' using errcode = '42501';
  end if;
  -- El vídeo tiene que estar en esa lección.
  if position(p_video_id in coalesce(v_content, '')) = 0 then
    raise exception 'Video not in lesson' using errcode = '22023';
  end if;

  v_new := p_watched::bit varying;

  insert into public.user_video_progress as p
    (user_id, lesson_id, video_id, duration_seconds, watched, watched_seconds, updated_at)
  values (
    v_user, p_lesson_id, p_video_id, p_duration_seconds, v_new,
    length(replace(p_watched, '0', '')), now()
  )
  on conflict (user_id, lesson_id, video_id) do update
  set
    -- Si cambia la duración (vídeo sustituido), se empieza de nuevo; si no, se une lo visto (OR).
    duration_seconds = excluded.duration_seconds,
    watched = case
      when p.duration_seconds = excluded.duration_seconds then p.watched | excluded.watched
      else excluded.watched
    end,
    watched_seconds = length(replace((case
      when p.duration_seconds = excluded.duration_seconds then p.watched | excluded.watched
      else excluded.watched
    end)::text, '0', '')),
    updated_at = now()
  returning * into v_row;

  return v_row;
end;
$$;

create function public.save_video_progress(
  p_lesson_id uuid,
  p_video_id text,
  p_duration_seconds integer,
  p_watched text
)
returns public.user_video_progress language sql security invoker set search_path = '' as $$
  select learning_private.record_video_progress(p_lesson_id, p_video_id, p_duration_seconds, p_watched);
$$;

revoke all on function learning_private.record_video_progress(uuid, text, integer, text),
  public.save_video_progress(uuid, text, integer, text) from public, anon, authenticated;
grant execute on function learning_private.record_video_progress(uuid, text, integer, text),
  public.save_video_progress(uuid, text, integer, text) to authenticated;

commit;
