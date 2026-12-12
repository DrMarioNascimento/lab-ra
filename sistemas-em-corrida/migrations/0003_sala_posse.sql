-- Isola comandos dos alunos dos snapshots da Mesa. Não altera salas de outros apps.
alter table salas add column if not exists host_token text;
alter table salas add column if not exists slots jsonb not null default '{}'::jsonb;
alter table salas add column if not exists votos jsonb not null default '{}'::jsonb;
alter table salas add column if not exists ballot_epoch integer not null default 0;
alter table salas add column if not exists ballot_open boolean not null default false;
