-- 2026-12-11: 値段を 子どもの 人数ごとに（1人目 2,200円・2人目から 1,100円）。買った 人数を 持つ
alter table public.entitlements add column if not exists kids integer not null default 1;
