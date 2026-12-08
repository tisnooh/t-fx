-- Applied on T-FX as migration tfx_stripe_delivery_tracking (2026-12-07). Initial schema reference; do not re-run.
-- Service-only durable dedupe; no raw Stripe payload or customer contact data.
create schema if not exists tfx_private;
revoke all on schema tfx_private from public, anon, authenticated;
create table tfx_private.stripe_deliveries (
  event_id text primary key, event_type text not null, live_mode boolean not null,
  body_hash text not null, claim_token uuid, locked_until timestamptz,
  processed_at timestamptz, created_at timestamptz not null default now()
);
alter table tfx_private.stripe_deliveries enable row level security;
revoke all on tfx_private.stripe_deliveries from public, anon, authenticated;
grant usage on schema tfx_private to service_role;
grant select,insert,update on tfx_private.stripe_deliveries to service_role;

create function public.tfx_claim_stripe_event(event_id text, event_type text, live_mode boolean, body_hash text, claim_token uuid)
returns text language plpgsql security invoker set search_path = '' as $$
declare existing tfx_private.stripe_deliveries%rowtype;
begin
  insert into tfx_private.stripe_deliveries(event_id,event_type,live_mode,body_hash)
  values ($1,$2,$3,$4) on conflict do nothing;
  select * into existing from tfx_private.stripe_deliveries d where d.event_id=$1 for update;
  if existing.body_hash <> $4 or existing.live_mode <> $3 then return 'conflict'; end if;
  if existing.processed_at is not null then return 'processed'; end if;
  if existing.locked_until > now() then return 'busy'; end if;
  update tfx_private.stripe_deliveries d set claim_token=$5,locked_until=now()+interval '2 minutes' where d.event_id=$1;
  return 'claimed';
end $$;

create function public.tfx_finish_stripe_event(event_id text, claim_token uuid, succeeded boolean)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  update tfx_private.stripe_deliveries d
  set processed_at=case when $3 then now() else null end,claim_token=null,locked_until=null
  where d.event_id=$1 and d.claim_token=$2 and d.processed_at is null;
  return found;
end $$;
revoke all on function public.tfx_claim_stripe_event(text,text,boolean,text,uuid) from public,anon,authenticated;
revoke all on function public.tfx_finish_stripe_event(text,uuid,boolean) from public,anon,authenticated;
grant execute on function public.tfx_claim_stripe_event(text,text,boolean,text,uuid) to service_role;
grant execute on function public.tfx_finish_stripe_event(text,uuid,boolean) to service_role;
