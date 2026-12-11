// 購入ページ（Stripe Checkout）を 作る。登録から 3日以内なら 1か月無料（trial 30日）
// 値段は 子どもの 人数ごと（段階料金: 1人目 2,200円、2人目から 1,100円。年は 22,000円／11,000円）。数量＝人数
import { cors, json, stripe, userClient, adminClient, appUrl } from '../_shared.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    const plan = body.plan === 'year' ? 'year' : 'month';
    const kids = Math.min(10, Math.max(1, Math.floor(Number(body.kids) || 1)));
    // 値段は lookup_key で さがす（tools/stripe_prices.sh で 作る）。古い 価格ID（1家庭 定額）には もどさない＝人数分 かかって しまうため
    const key = plan === 'year' ? 'jibun_year_v2' : 'jibun_month_v2';
    const found = await stripe.prices.list({ lookup_keys: [key], active: true, limit: 1 });
    const price = found.data[0]?.id;
    if (!price) return json({ error: 'price not configured (run tools/stripe_prices.sh)' }, 500);

    const sb = userClient(req);
    const { data: { user }, error } = await sb.auth.getUser();
    if (error || !user) return json({ error: 'not signed in' }, 401);

    const admin = adminClient();
    const { data: fam } = await admin.from('families').select('created_at').eq('id', user.id).maybeSingle();
    const { data: ent } = await admin.from('entitlements').select('stripe_customer_id,status').eq('user_id', user.id).maybeSingle();
    const createdAt = fam?.created_at ? new Date(fam.created_at).getTime() : Date.now();
    const withinTrial = Date.now() - createdAt <= 3 * 24 * 3600 * 1000;   // 3日以内の 購入 → 1か月 無料

    let customer = ent?.stripe_customer_id ?? undefined;
    if (!customer) {
      const c = await stripe.customers.create({ email: user.email ?? undefined, metadata: { user_id: user.id } });
      customer = c.id;
      await admin.from('entitlements').upsert({ user_id: user.id, stripe_customer_id: customer, updated_at: new Date().toISOString() });
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer,
      line_items: [{ price, quantity: kids }],
      subscription_data: withinTrial ? { trial_period_days: 30, metadata: { user_id: user.id, plan, kids: String(kids) } } : { metadata: { user_id: user.id, plan, kids: String(kids) } },
      client_reference_id: user.id,
      metadata: { user_id: user.id, plan, kids: String(kids) },
      success_url: appUrl() + '?paid=1',
      cancel_url: appUrl() + '?paid=0',
      locale: 'ja',
      allow_promotion_codes: true,
    });
    return json({ url: session.url, free_month: withinTrial });
  } catch (e) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
