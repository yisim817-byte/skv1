-- 청라 SK V1 임대 사전접수 대장 (2026-12-31 운영 DB 적용).
-- 분양 대장(skv1_lead)과 분리한다. 모든 표는 RLS를 켜고 서버(service_role)만 읽고 쓴다.
-- 순서 기준: 희망 층마다 그 층을 고른 시각(wish.set_at). 조건을 바꿔도 그대로 둔 층의 시각은 유지한다.
begin;

create table public.skv1_lease_cfg (key text primary key, value text not null, updated_at timestamptz not null default now());
insert into public.skv1_lease_cfg(key,value) values
  ('stage','prereg'),        -- prereg 사전접수 / priority 우선 안내 / open 일반 공개 / stopped 중지
  ('respond_days','2'),      -- 제안 뒤 응답 기한(영업일)
  ('priority_days','5'),     -- 사전접수 고객 우선 안내 기간(영업일)
  ('kakao_enabled','true'), ('email_enabled','true');

create table public.skv1_lease (
  id uuid primary key default gen_random_uuid(),
  receipt_no text not null unique,
  site text not null check (site in ('skv1','store','site')),
  name text, phone text, company text, biz text, area text, use_type text, move_when text,
  consent_version text not null, consent_sms boolean not null default false,
  page text, referrer text, utm jsonb not null default '{}'::jsonb, ip_hash text,
  eligible text not null default 'unchecked' check (eligible in ('unchecked','ok','no')), -- 입주 업종 확인 결과
  same_company_as uuid references public.skv1_lease(id),                                    -- 한 기업이 여러 번호로 접수한 경우 대표 접수
  status text not null default 'active' check (status in ('active','contract','withdrawn','expired')),
  memo_internal text,
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  last_submit_at timestamptz not null default now(),
  unique (phone, is_test)
);
create table public.skv1_lease_wish (
  lease_id uuid not null references public.skv1_lease(id) on delete cascade,
  rank smallint not null check (rank between 1 and 3),
  floor text not null,
  set_at timestamptz not null default now(),
  primary key (lease_id, rank), unique (lease_id, floor)
);
create table public.skv1_lease_log (
  id bigint generated always as identity primary key,
  lease_id uuid not null references public.skv1_lease(id) on delete cascade,
  kind text not null check (kind in ('new','changed','review')),
  payload jsonb not null, created_at timestamptz not null default now()
);
create table public.skv1_lease_unit (
  id uuid primary key default gen_random_uuid(),
  unit_no text not null unique, floor text not null, area_m2 numeric,
  lessor text, cleared_on date,                 -- 임대인 / 관리기관·신탁 확인을 마친 날
  deposit bigint, monthly_rent bigint, available_on date,
  status text not null default 'draft' check (status in ('draft','ready','offered','contract','public')),
  created_at timestamptz not null default now(),
  -- 빈칸이 있는 호실은 안내 대상으로 열 수 없다.
  check (status = 'draft' or (lessor is not null and cleared_on is not null and deposit is not null and monthly_rent is not null and available_on is not null))
);
create table public.skv1_lease_offer (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.skv1_lease_unit(id),
  lease_id uuid not null references public.skv1_lease(id),
  offered_at timestamptz not null default now(), respond_by timestamptz not null,
  answer text check (answer in ('accepted','declined','expired')), answered_at timestamptz,
  unique (unit_id, lease_id)
);
create unique index skv1_lease_offer_one_open on public.skv1_lease_offer(unit_id) where answer is null; -- 한 호실은 한 기업에게만 제안
create table public.skv1_lease_msg (
  id uuid primary key default gen_random_uuid(),
  lease_id uuid not null references public.skv1_lease(id) on delete cascade,
  channel text not null check (channel in ('kakao','email')), reason text not null, status text not null default 'pending',
  attempts int not null default 0, locked_until timestamptz, next_attempt_at timestamptz not null default now(),
  error_code text, provider_id text, created_at timestamptz not null default now(), sent_at timestamptz
);
create index on public.skv1_lease_wish(floor, set_at);
create index on public.skv1_lease_msg(status, next_attempt_at);

create function public.skv1_lease_submit(p jsonb) returns jsonb language plpgsql security definer set search_path to '' as $$
declare
  r public.skv1_lease; rc text; v_state text; ids uuid[] := '{}'; mid uuid; ch text; i int; f text;
  v_test boolean := coalesce((p->>'is_test')::boolean, false);
  v_phone text := p->>'phone'; v_ip text := nullif(p->>'ip_hash',''); v_receipt text := nullif(p->>'receipt_no','');
  v_wish text[] := array(select jsonb_array_elements_text(p->'wishes'));
  old jsonb;
begin
  if (select value from public.skv1_lease_cfg where key='stage') = 'stopped' then return jsonb_build_object('ok',false,'reason','stopped'); end if;
  if coalesce(array_length(v_wish,1),0) not between 1 and 3 or (select count(distinct x) from unnest(v_wish) x) <> array_length(v_wish,1) then
    return jsonb_build_object('ok',false,'reason','wish'); end if;
  perform pg_advisory_xact_lock(hashtextextended('skv1_lease:'||v_phone, 0));
  select * into r from public.skv1_lease where phone=v_phone and is_test=v_test for update;
  if not found then
    if (select count(*) from public.skv1_lease where created_at>now()-interval '1 minute' and is_test=v_test) >= 30 then return jsonb_build_object('ok',false,'reason','busy'); end if;
    if v_ip is not null and (select count(*) from public.skv1_lease where ip_hash=v_ip and created_at>now()-interval '10 minutes' and is_test=v_test) >= 30 then return jsonb_build_object('ok',false,'reason','limited'); end if;
    loop
      rc := 'RT'||to_char(now() at time zone 'Asia/Seoul','YYMMDD')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,6));
      exit when not exists(select 1 from public.skv1_lease where receipt_no=rc);
    end loop;
    insert into public.skv1_lease(receipt_no,site,name,phone,company,biz,area,use_type,move_when,consent_version,consent_sms,page,referrer,utm,ip_hash,is_test)
    values (rc,p->>'site',p->>'name',v_phone,nullif(p->>'company',''),p->>'biz',p->>'area',nullif(p->>'use',''),nullif(p->>'move_when',''),p->>'consent_version',
      coalesce((p->>'consent_sms')::boolean,false),nullif(p->>'page',''),nullif(p->>'referrer',''),coalesce(p->'utm','{}'::jsonb),v_ip,v_test) returning * into r;
    for i in 1..array_length(v_wish,1) loop insert into public.skv1_lease_wish(lease_id,rank,floor) values (r.id,i,v_wish[i]); end loop;
    v_state := 'new';
  elsif v_receipt is distinct from r.receipt_no then
    -- 접수번호를 모르면 남의 순서를 바꾸지 못하게 원래 조건을 그대로 두고 담당자 확인으로 돌린다. 접수번호도 알려 주지 않는다.
    if (select count(*) from public.skv1_lease_log where lease_id=r.id and kind='review' and created_at>now()-interval '1 day') >= 5 then return jsonb_build_object('ok',false,'reason','limited'); end if;
    v_state := 'review';
  else
    select jsonb_object_agg(floor,set_at) into old from public.skv1_lease_wish where lease_id=r.id;
    delete from public.skv1_lease_wish where lease_id=r.id;
    for i in 1..array_length(v_wish,1) loop
      f := v_wish[i];
      insert into public.skv1_lease_wish(lease_id,rank,floor,set_at) values (r.id,i,f,coalesce((old->>f)::timestamptz,now()));
    end loop;
    update public.skv1_lease set name=p->>'name', company=coalesce(nullif(p->>'company',''),company), biz=p->>'biz', area=p->>'area',
      use_type=coalesce(nullif(p->>'use',''),use_type), move_when=coalesce(nullif(p->>'move_when',''),move_when), consent_sms=coalesce((p->>'consent_sms')::boolean,false),
      consent_version=p->>'consent_version', last_submit_at=now(), eligible=case when biz is distinct from p->>'biz' then 'unchecked' else eligible end
    where id=r.id returning * into r;
    v_state := 'changed';
  end if;
  insert into public.skv1_lease_log(lease_id,kind,payload) values (r.id,v_state,(p - 'ip_hash' - 'utm' - 'referrer') || jsonb_build_object('before',old));
  foreach ch in array array['kakao','email'] loop
    insert into public.skv1_lease_msg(lease_id,channel,reason,status,error_code) values (r.id,ch,v_state,case when v_test then 'skipped' else 'pending' end,case when v_test then 'TEST' end) returning id into mid;
    if not v_test then ids := ids||mid; end if;
  end loop;
  return jsonb_build_object('ok',true,'state',v_state,'receipt_no',case when v_state<>'review' then r.receipt_no end,'received_at',case when v_state='changed' then now() when v_state='new' then r.created_at end,'test',v_test,'jobs',to_jsonb(ids));
end $$;

-- 층별 접수 순서. 입주 업종 확인을 통과한 기업만, 그 층을 고른 시각이 빠른 순서.
create function public.skv1_lease_queue(p_floor text, p_test boolean default false)
returns table(pos bigint, lease_id uuid, receipt_no text, wish_rank smallint, set_at timestamptz) language sql stable security definer set search_path to '' as $$
  select row_number() over (order by q.set_at, q.receipt_no), q.id, q.receipt_no, q.rank, q.set_at from (
    select distinct on (coalesce(l.same_company_as,l.id)) l.id, l.receipt_no, w.rank, w.set_at
    from public.skv1_lease l join public.skv1_lease_wish w on w.lease_id=l.id
    where l.status='active' and l.eligible='ok' and l.is_test=p_test and w.floor in (p_floor,'상관없음')
    order by coalesce(l.same_company_as,l.id), w.set_at, w.rank) q
$$;

create function public.skv1_add_bizdays(t timestamptz, n int) returns timestamptz language plpgsql immutable set search_path to '' as $$
declare d timestamp := t at time zone 'Asia/Seoul'; k int := 0;
begin -- 토·일만 뺀다. 공휴일은 담당자가 respond_by 를 직접 늦춘다.
  while k<n loop d := d + interval '1 day'; if extract(isodow from d)<6 then k := k+1; end if; end loop;
  return d at time zone 'Asia/Seoul';
end $$;

-- 다음 순서 기업에게 제안을 만든다. 고객에게 연락은 하지 않는다(담당자가 확인 뒤 직접 한다).
create function public.skv1_lease_offer_next(p_unit uuid) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u public.skv1_lease_unit; q record; o public.skv1_lease_offer;
begin
  if (select value from public.skv1_lease_cfg where key='stage') <> 'priority' then return jsonb_build_object('ok',false,'reason','stage'); end if;
  select * into u from public.skv1_lease_unit where id=p_unit for update;
  if not found or u.status not in ('ready','offered') then return jsonb_build_object('ok',false,'reason','unit'); end if;
  update public.skv1_lease_offer set answer='expired', answered_at=now() where unit_id=u.id and answer is null and respond_by<now();
  if exists(select 1 from public.skv1_lease_offer where unit_id=u.id and (answer is null or answer='accepted')) then return jsonb_build_object('ok',false,'reason','waiting'); end if;
  select * into q from public.skv1_lease_queue(u.floor) x where not exists(select 1 from public.skv1_lease_offer z where z.unit_id=u.id and z.lease_id=x.lease_id) order by x.pos limit 1;
  if not found then return jsonb_build_object('ok',false,'reason','empty'); end if;
  insert into public.skv1_lease_offer(unit_id,lease_id,respond_by) values (u.id,q.lease_id,public.skv1_add_bizdays(now(),(select value::int from public.skv1_lease_cfg where key='respond_days'))) returning * into o;
  update public.skv1_lease_unit set status='offered' where id=u.id;
  return jsonb_build_object('ok',true,'receipt_no',q.receipt_no,'respond_by',o.respond_by);
end $$;

create function public.skv1_lease_msg_claim(p_id uuid) returns jsonb language plpgsql security definer set search_path to '' as $$
declare m public.skv1_lease_msg; r public.skv1_lease;
begin
  update public.skv1_lease_msg set status='sending', attempts=attempts+1, locked_until=now()+interval '2 minutes'
  where id=p_id and attempts<60 and next_attempt_at<=now() and (status='pending' or (status='sending' and locked_until<now())) returning * into m;
  if not found then return null; end if;
  select * into r from public.skv1_lease where id=m.lease_id;
  return jsonb_build_object('msg',to_jsonb(m),'lease',to_jsonb(r)-'ip_hash','wishes',(select string_agg(rank||'순위 '||floor,', ' order by rank) from public.skv1_lease_wish where lease_id=r.id));
end $$;
create function public.skv1_lease_msg_finish(p_id uuid, p_status text, p_error text, p_provider text) returns void language plpgsql security definer set search_path to '' as $$
begin
  if p_status not in ('sent','pending','failed','skipped') then raise exception 'invalid status'; end if;
  update public.skv1_lease_msg set status=case when p_status='pending' and attempts>=60 then 'failed' else p_status end, error_code=left(p_error,120), provider_id=left(p_provider,100),
    locked_until=null, sent_at=case when p_status='sent' then now() end, next_attempt_at=now()+least(interval '3 hours', interval '2 minutes'*power(2,least(attempts,8)))
  where id=p_id and status='sending';
end $$;
create function public.skv1_lease_retry_due() returns uuid[] language plpgsql security definer set search_path to '' as $$
declare ids uuid[];
begin
  update public.skv1_lease set ip_hash=null where ip_hash is not null and created_at<now()-interval '1 day';
  -- 보유 기간 1년이 지나면 개인정보와 변경 이력을 지운다.
  delete from public.skv1_lease_log where lease_id in (select id from public.skv1_lease where phone is not null and status<>'contract' and last_submit_at<now()-interval '1 year');
  update public.skv1_lease set name=null, phone=null, company=null, biz=null, referrer=null, memo_internal=null, status='expired'
    where phone is not null and status<>'contract' and last_submit_at<now()-interval '1 year';
  select coalesce(array_agg(id),'{}') into ids from (select id from public.skv1_lease_msg where attempts<60 and created_at>now()-interval '7 days'
    and ((status='pending' and next_attempt_at<=now()) or (status='sending' and locked_until<now())) order by created_at limit 10) x;
  return ids;
end $$;

do $$ declare t text; f record; begin
  foreach t in array array['skv1_lease','skv1_lease_wish','skv1_lease_log','skv1_lease_unit','skv1_lease_offer','skv1_lease_msg','skv1_lease_cfg'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
  for f in select oid::regprocedure sig from pg_proc where pronamespace='public'::regnamespace and (proname like 'skv1\_lease%' or proname='skv1_add_bizdays') loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    execute format('grant execute on function %s to service_role', f.sig);
  end loop;
end $$;
commit;

-- 알림 재시도와 보유 기간 정리(5분마다). 분양용 skv1_lead_retry_kick 과 같은 방식. 로컬 시험에서는 pg_net·pg_cron 이 없어 뺀다.
/*
create function public.skv1_lease_retry_kick() returns bigint language plpgsql security definer set search_path to '' as $$
declare rid bigint;
begin
  if not exists(select 1 from public.skv1_lease_msg where status in ('pending','sending') and created_at>now()-interval '7 days')
     and not exists(select 1 from public.skv1_lease where ip_hash is not null and created_at<now()-interval '1 day')
     and not exists(select 1 from public.skv1_lease where phone is not null and status<>'contract' and last_submit_at<now()-interval '1 year') then return null; end if;
  select net.http_post(
    url := 'https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1/skv1-lease-submit/retry',
    headers := jsonb_build_object('Content-Type','application/json','x-skv1-secret',(select value from public.skv1_lead_cfg where key='hook_secret')),
    body := '{}'::jsonb, timeout_milliseconds := 60000) into rid;
  return rid;
end $$;
revoke all on function public.skv1_lease_retry_kick() from public, anon, authenticated;
select cron.schedule('skv1-lease-retry', '*/5 * * * *', 'select public.skv1_lease_retry_kick()');
*/
