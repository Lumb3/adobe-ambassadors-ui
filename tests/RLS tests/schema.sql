\set ON_ERROR_STOP on

begin;

-- Check the actual tables as the role used by the public Data API.
set local role anon;

do $$
declare
  table_name text;
begin
  foreach table_name in array array['blogs', 'events', 'board_members'] loop
    if not row_security_active(format('public.%I', table_name)::regclass) then
      raise exception 'Expected active RLS for anon on public.%', table_name;
    end if;
  end loop;
end;
$$;

reset role;

-- Clone the actual constraints and defaults. Each identity column gets its own
-- sequence, so the fixtures do not change the public tables or their sequences.
create temporary table blogs_fixture (like public.blogs including all);
create temporary table events_fixture (like public.events including all);
create temporary table board_fixture (like public.board_members including all);

create function pg_temp.expect_check(statement text, expected_constraint text)
returns void
language plpgsql
as $$
declare
  actual_constraint text;
begin
  execute statement;
  raise exception 'Expected % to reject: %', expected_constraint, statement;
exception
  when check_violation then
    get stacked diagnostics actual_constraint = constraint_name;
    if actual_constraint is distinct from expected_constraint then
      raise exception 'Expected constraint %, got %', expected_constraint, actual_constraint;
    end if;
end;
$$;

insert into blogs_fixture (title, body)
values ('Workshop recap', 'We tried a creative exercise.');

insert into events_fixture (id, title, starts_at, ends_at, location, description, location_url, rsvp_url)
values ('poster-lab', 'Poster Lab', '2027-01-21 17:00-07', '2027-01-21 18:30-07',
  'Creative Commons', 'Design a poster.', 'https://example.com/map', 'https://example.com/rsvp');

insert into board_fixture (name, role, major, photo_url)
values ('Board member', 'President', 'Design', 'https://example.com/photo.jpg');

do $$
declare
  fixture record;
  column_name text;
begin
  if not exists (select 1 from blogs_fixture where id = 1 and published_at = now()) then
    raise exception 'Expected blogs to default id and published_at';
  end if;
  if not exists (select 1 from events_fixture where is_online is false) then
    raise exception 'Expected events to default is_online to false';
  end if;
  if not exists (select 1 from board_fixture where id = 1 and created_at = now()) then
    raise exception 'Expected board_members to default id and created_at';
  end if;

  for fixture in
    select * from (values
      ('blogs_fixture', 'posts_required_text', array['title', 'body']),
      ('events_fixture', 'events_required_text', array['id', 'title', 'location', 'description', 'location_url', 'rsvp_url']),
      ('board_fixture', 'board_members_required_text', array['name', 'role', 'major', 'photo_url'])
    ) as required_fields(table_name, constraint_name, columns)
  loop
    foreach column_name in array fixture.columns loop
      -- For URL fields, whitespace violates two constraints. PostgreSQL
      -- evaluates named CHECK constraints alphabetically.
      perform pg_temp.expect_check(
        format('update %I set %I = %L', fixture.table_name, column_name, '   '),
        fixture.constraint_name
      );
    end loop;
  end loop;
end;
$$;

select pg_temp.expect_check(
  $$update events_fixture set location_url = 'https://example.com/has spaces'$$,
  'events_valid_location_url'
);
select pg_temp.expect_check(
  $$update events_fixture set rsvp_url = 'ftp://example.com/rsvp'$$,
  'events_valid_rsvp_url'
);
select pg_temp.expect_check(
  $$update board_fixture set photo_url = '/photo.jpg'$$,
  'board_members_valid_photo_url'
);
select pg_temp.expect_check(
  'update events_fixture set ends_at = starts_at',
  'valid_event_time'
);
select pg_temp.expect_check(
  $$update events_fixture set ends_at = starts_at - interval '1 minute'$$,
  'valid_event_time'
);

rollback;
