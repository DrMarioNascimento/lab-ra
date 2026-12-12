create table if not exists salas (
  code       text primary key,
  revision   integer not null default 1,
  state      jsonb not null,
  updated_at timestamptz not null default now()
);
