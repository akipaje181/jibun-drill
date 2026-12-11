// 共通: Stripe と Supabase の クライアント、CORS
import Stripe from 'https://esm.sh/stripe@14.25.0?target=deno';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

export const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

export const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', { apiVersion: '2024-06-20', httpClient: Stripe.createFetchHttpClient() });

// 呼び出した 保護者（JWT）として 動く クライアント
export function userClient(req: Request) {
  return createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_ANON_KEY') ?? '', {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  });
}
// サーバ権限の クライアント（利用権を 書く）
export function adminClient() {
  return createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
}
export function appUrl() { return (Deno.env.get('APP_URL') ?? 'https://akipaje181.github.io/jibun-drill/').replace(/\/?$/, '/'); }

// 値段（子どもの 人数ごとの 段階料金）を lookup_key で さがし、無ければ この Stripe アカウントに 作る。
// Secrets の 鍵と 同じ アカウントに 作るので、テスト環境と 本番を 取りちがえない
const PRICE_DEF = {
  month: { key: 'jibun_month_v2', interval: 'month', first: 2200, extra: 1100, nick: '月払い（1人目2,200・2人目から1,100）' },
  year: { key: 'jibun_year_v2', interval: 'year', first: 22000, extra: 11000, nick: '年払い（1人目22,000・2人目から11,000）' },
} as const;
export async function ensurePrice(plan: 'month' | 'year'): Promise<string> {
  const d = PRICE_DEF[plan];
  const found = await stripe.prices.list({ lookup_keys: [d.key], active: true, limit: 1 });
  if (found.data[0]) return found.data[0].id;
  const prods = await stripe.products.search({ query: "metadata['jibun']:'v2'" }).catch(() => ({ data: [] as any[] }));
  const product = prods.data[0]?.id ?? (await stripe.products.create({
    name: 'じぶんドリル（子ども1人ごと）',
    description: '1人目 月2,200円・2人目から 月1,100円（年払いは 22,000円・11,000円）',
    metadata: { jibun: 'v2' },
  })).id;
  const price = await stripe.prices.create({
    product, currency: 'jpy', recurring: { interval: d.interval },
    billing_scheme: 'tiered', tiers_mode: 'graduated',
    tiers: [{ up_to: 1, unit_amount: d.first }, { up_to: 'inf', unit_amount: d.extra }],
    lookup_key: d.key, transfer_lookup_key: true, nickname: d.nick,
  });
  return price.id;
}
