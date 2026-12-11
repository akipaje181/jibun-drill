// 子どもの 人数（＝サブスクの 数量）を かえる。ふやした 分は 日割りで 次の 請求に 足される
import { cors, json, stripe, userClient, adminClient } from '../_shared.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { kids } = await req.json().catch(() => ({ kids: 0 }));
    const n = Math.floor(Number(kids));
    if (!(n >= 1 && n <= 10)) return json({ error: 'bad kids' }, 400);

    const sb = userClient(req);
    const { data: { user }, error } = await sb.auth.getUser();
    if (error || !user) return json({ error: 'not signed in' }, 401);

    const admin = adminClient();
    const { data: ent } = await admin.from('entitlements').select('stripe_subscription_id,status').eq('user_id', user.id).maybeSingle();
    if (!ent?.stripe_subscription_id) return json({ error: 'no subscription' }, 400);

    const sub = await stripe.subscriptions.retrieve(ent.stripe_subscription_id);
    const item = sub.items.data[0];
    if (!item) return json({ error: 'no item' }, 400);
    if (item.quantity !== n) {
      await stripe.subscriptions.update(sub.id, {
        items: [{ id: item.id, quantity: n }],
        proration_behavior: 'create_prorations',
        metadata: { ...sub.metadata, kids: String(n) },
      });
    }
    await admin.from('entitlements').update({ kids: n, updated_at: new Date().toISOString() }).eq('user_id', user.id);
    return json({ kids: n });
  } catch (e) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
