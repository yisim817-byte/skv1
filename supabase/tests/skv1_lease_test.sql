-- 로컬 Postgres에서만 돌린다. 운영 DB에서 실행하지 않는다.
\set ON_ERROR_STOP on
create function pg_temp.sub(ph text, w jsonb, extra jsonb default '{}') returns jsonb language sql as
$$ select public.skv1_lease_submit(jsonb_build_object('site','skv1','name','시험','phone',ph,'biz','조립','area','30~50평','consent_version','t','wishes',w)||extra) $$;
do $$ declare a jsonb; b jsonb; c jsonb; x jsonb; u uuid; t0 timestamptz; begin
  a := pg_temp.sub('01000000001','["3층","9층"]'); assert a->>'state'='new' and a->>'receipt_no' like 'RT%' and jsonb_array_length(a->'jobs')=2, 'new';
  update skv1_lease_wish set set_at=now()-interval '3 hours';
  b := pg_temp.sub('01000000002','["3층"]'); update skv1_lease_wish set set_at=now()-interval '2 hours' where set_at=now();
  c := pg_temp.sub('01000000003','["상관없음"]'); update skv1_lease_wish set set_at=now()-interval '1 hour' where set_at=now();
  assert (select count(*) from skv1_lease_queue('3층'))=0, '업종 확인 전에는 순서에 없다';
  update skv1_lease set eligible='ok';
  assert (select array_agg(receipt_no order by pos) from skv1_lease_queue('3층'))=array[a->>'receipt_no',b->>'receipt_no',c->>'receipt_no'], '접수 순서';
  x := pg_temp.sub('01000000001','["7층"]'); assert x->>'state'='review' and x->>'receipt_no' is null, '접수번호 없이 변경 불가';
  assert (select count(*) from skv1_lease_wish w join skv1_lease l on l.id=w.lease_id where l.phone='01000000001')=2, '원래 조건 유지';
  select w.set_at into t0 from skv1_lease_wish w join skv1_lease l on l.id=w.lease_id where l.phone='01000000001' and floor='3층';
  x := pg_temp.sub('01000000001','["7층","3층"]',jsonb_build_object('receipt_no',a->>'receipt_no')); assert x->>'state'='changed', 'changed';
  assert (select w.set_at from skv1_lease_wish w join skv1_lease l on l.id=w.lease_id where l.phone='01000000001' and floor='3층')=t0, '그대로 둔 층은 시각 유지';
  assert (select w.set_at from skv1_lease_wish w join skv1_lease l on l.id=w.lease_id where l.phone='01000000001' and floor='7층')>t0, '새 층은 바꾼 시각';
  assert (pg_temp.sub('01000000009','["3층","3층"]'))->>'reason'='wish', '중복 층';
  assert (pg_temp.sub('01000000008','["3층"]','{"is_test":true}'))->'jobs'='[]'::jsonb, '시험 접수는 알림 0건';
  begin insert into skv1_lease_unit(unit_no,floor,status) values ('X','3층','ready'); raise exception 'fail'; exception when check_violation then null; end;
  insert into skv1_lease_unit(unit_no,floor,lessor,cleared_on,deposit,monthly_rent,available_on,status) values ('시험','3층','시험',current_date,1,1,current_date,'ready') returning id into u;
  assert (skv1_lease_offer_next(u))->>'reason'='stage', '우선 안내 단계 전에는 제안 불가';
  update skv1_lease_cfg set value='priority' where key='stage';
  assert (skv1_lease_offer_next(u))->>'receipt_no'=a->>'receipt_no', '1번 제안';
  assert (skv1_lease_offer_next(u))->>'reason'='waiting', '한 호실 한 기업';
  update skv1_lease_offer set respond_by=now()-interval '1 minute';
  assert (skv1_lease_offer_next(u))->>'receipt_no'=b->>'receipt_no', '기한 뒤 다음 순서';
  update skv1_lease set same_company_as=(select id from skv1_lease where phone='01000000001') where phone='01000000002';
  assert (select count(*) from skv1_lease_queue('3층'))=2, '한 기업은 한 자리';
  assert skv1_add_bizdays('2027-01-08 10:00+09',2)='2027-01-12 10:00+09', '금요일+2영업일=화요일';
  update skv1_lease_cfg set value='stopped' where key='stage'; assert (pg_temp.sub('01000000007','["3층"]'))->>'reason'='stopped', '중지';
end $$;
set role anon; do $$ begin perform 1 from public.skv1_lease; raise exception 'fail'; exception when insufficient_privilege then null; end $$;
do $$ begin perform public.skv1_lease_queue('3층'); raise exception 'fail'; exception when insufficient_privilege then null; end $$; reset role;
\echo PASS
