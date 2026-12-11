# じぶんドリル（事業・販売用）

学年（小1〜中3）を えらぶと、その学年の中身に切り替わり、おうちの人が **自分で問題を作れる** 家庭学習ドリル（PWA）。
土台は「すずドリル」v25（`../すずドリル/`。そちらは すず専用として凍結。こちらには影響しない）。

## 使い方（ローカルで見る）
- `.claude/launch.json` の `jibun`（`python3 -m http.server 8766`）で配信して http://localhost:8766 を開く。file:// 直開きは localStorage が使えない。
- 初回は「はじめに」画面で なまえ・学年を登録 → ホーム。

## ファイル
| ファイル | 中身 |
|---|---|
| `index.html` | 本体（画面・手書き・まるつけ・記録・やる気の仕組み・つくる画面）。学年の中身は持たない |
| `packs/index.js` | 学年一覧（`PACKS.grades`：id・名前・ことばの調子 tone・キャラの既定 cute）と登録口 `PACKS.register(学年, 教科, factory)` |
| `packs/e2/math.js` | 小2 さんすう 文章題 34型＋ちょうせん 6型（TYPES/UNITS/GEN/LESSONS/SCHOOL/HINTS）。すずドリルから移したもの |
| `packs/e2/calc.js` | 小2 けいさん1まい（60回コース） |
| `packs/e2/kanji.js` | 小2 配当漢字 160字 |
| `packs/j1/math.js` | 中1 数学 36型（正負の数・文字と式・一次方程式・比例反比例・図形・データ）＋ワンポイント |
| `packs/j1/calc.js` | 中1 計算1枚（60回。math の生成器を使う） |
| `tools/verify.js` | 生成器の機械検証 `node tools/verify.js e2 math 400` |
| `sw.js` | オフライン用キャッシュ。**中身を変えたら VERSION を上げ、パックを足したら CORE に追加** |

## 仕組み
- **パック**: `PACKS.register('j1', 'math', function (H) { ...; return { name, label, types, units, order, gen, lessons, school, defaultWeak, hints }; })`。`H` は本体の生成ヘルパー（`ri ch gd step5 num pair pk P tm lv`）。`H.lv()` が型ごとの難しさ（0/1/2）。
- 本体の `applyPack()` が、プロフィールの学年のパック ＋ 自作データ（`localStorage: jibun.content`）から `TYPES/UNITS/GEN/LESSONS/SCHOOL/CGEN/COURSE/KANJI` を組み立てる。以降の画面（きょうの5問・にがて・記録・印刷・カレンダー）はそれをそのまま使う。
- **プロフィール**（`jibun.profiles`）: `{ list:[{id,name,grade,tone?,cute?}], current }`。記録は子どもごと `jibun.rec.<id>`。学年・ことば・キャラの変更はマイルーム（マイページ）の「せってい」。
- **ことばの調子** `T(key)`: `kana`（小1〜3）／`normal`（小4〜）。主要画面（タイル名・見出し・ボタン・採点メッセージ・手書き枠）を辞書化済み。結果パネル・クエスト・ヘルプなど細部はまだ kana のまま。
- **キャラ（cute）**: 小学生は出す、中学生は出さない が既定。出さないときは 起動時の声かけ・部屋・なかま・いろ・アクセサリー・かざり を隠し、レベル・★・メダル・クエストは残す。
- **答えの種類** `ans.k`: `n`（0以上の整数＋単位）/ `int`（負もOK、「−」ボタン）/ `dec`（小数）/ `frac`（整数＋分子/分母、約分して比較）/ `text`（文字。全半角・大小・空白を無視）/ `expr`（文字式。`sameExpr`＝形をそろえて文字に数を入れ4回一致で正解。×が残る・かっこが残る・項の数が違う＝不正解。`pre:'y='` で接頭辞、記号キーつき）/ `int` に `pre:'x='` で方程式の解 / `pair` / `pick` / `choice` / `self`。
- **テストの結果を入れる**: 写真読み取りは外した（APIキーを端末に置かないため。サーバ経由で後から）。型と○✗を手で入れて、まちがえた型を多めにしたプリント10まいを作る。ページには `grade` を持たせ、他学年では出さない。

## じぶんで つくる（自作データ）
`content.units[]`: `{ id, grade, kind:'tpl'|'card', name, items:[...] }`
- **穴あき（tpl）** item: `{ id, name, text:'りんごが {a}こ…', vars:[{n:'a',min,max,step,list?}], ans:'a+b', unit, kind:'n'|'int'|'dec', cond:'a>b', shiki:'{a}+{b}={a+b}' }`。
  - 式は `evalExpr`（自前パーサ。eval不使用）: `+ - * / % ^ ( )`、`abs floor ceil round min max sqrt`、比較と `&&` `||`。全角記号も可。
  - 生成は `tplGen(item)`: 条件に合う組み合わせを200回まで探し、`n` なら負・小数を捨てる。作成画面で「見本を5問」を出して確かめられる。
  - 1 item = 1型（`u_<unit>_<item>`）。記録・にがて・難しさ判定がそのまま効く。
- **カード（card）** item: `{ id, q, a, opts:[], note, mode:'choice'|'input'|'self' }`。1カテゴリー = 1型（`u_<unit>`）。カードごとの正誤は `_types['card_<id>']` に別で記録し、まちがえたカードほど出やすい（同じ5問内では重複を避ける）。4たくの候補が足りないときは同じカテゴリーの他の答えから補う。
- まとめて入れる（1行1問 `問題, 答え, 候補1｜候補2, かいせつ`。タブ区切りも可）。書き出し／読み込み（JSON、共有シートかクリップボード）。

## すずドリルの 新しい版を 取りこむ（v10 = すずドリル v45 相当）
じぶんドリルは すずドリル v26 から 分かれた。すずドリルが 進んだら、**3者マージ**で 取りこむ（2026-12-11 に v26→v45 を この方法で 取りこんだ）。
1. `base` = 前回 取りこんだ すずドリルの index.html（`git show <コミット>:index.html`。今回の 取りこみ先は v45 = `c4ac78c`）、`ours` = じぶんドリルの index.html、`theirs` = すずドリルの 最新 index.html。
2. `git merge-file -p ours base theirs > merged.html` → 衝突（今回 29か所）を 解く。方針: データ（TYPES/GEN/LESSONS/CGEN/KANJI/SCHOOL/HINTS）と テストの 写真読み取りは **ours**、それ以外の 新機能は **theirs** を 入れて `T()`・`cute()`・`packLabel()` を かぶせる。
3. 小2の 中身は `packs/e2/*.js` を すずドリルから 作りなおす（TYPES〜HINTS を 切り出し、`GD` を `H.lv()` に）。生成器が 使う 部品は `H`（`boxes TMIN5 tmod tmt clockSVG rulerSVG qpic`）で 渡す。
4. すず固有の ものを 一般向けに: しゅじんこうの 名前は `kidName()`、`heroOn()` は `cute()` のときだけ、絵の すず（`suzuImg`）は しゅじんこうが 女の子の ときだけ（ドリまるの ときは ドリまるの SVG、キャラなしの 学年は 出さない）、`suzu.*` の 保存キーは `pkey()`、ヘルプの「すずさん」向けの 記事は 外す。
5. 学年に よって 出す もの: 九九 `PACK_MATH.kuku`、おぼえかたカード `PACK_MATH.kotsu`、あいぼう・きせかえ・起動の 声かけは `cute()`。中身の ない 学年（型も 自作も ない）で どの 画面も 落ちない ことを 確かめる。
6. `node tools/verify.js e2 math 400` ほか、小2・中1・空の 学年で 全タイルを 開く → `sw.js` の VERSION と CORE（img・packs の 一覧）を 直して push。
- ローカルで 見る ときは、ログイン画面で 止まらない よう `config.js` を 空に、`sw.js` を 何もしない ものに さしかえて 配信する（`.claude/launch.json` の `jibun-test`）。

## 学年を足す・型を足す
1. `packs/<学年>/math.js` を作り `PACKS.register` する（既存の e2 を雛形に）。`index.html` の `<script src>` と `sw.js` の CORE に追加。
2. `node tools/verify.js <学年> math 400` を通す（式の検算・負の答え・答えと最後の式の一致・単位の桁）。
3. `sw.js` の VERSION を上げる。

## アカウント・同期・課金（Supabase＋Stripe）
- `config.js` に `supabaseUrl` と `supabaseAnonKey` を入れると有効になる。空のあいだは端末だけで動く（ログイン画面も出ない）。
- ログインは メール＋パスワード（確認メールあり）。ログインしないと使えない。登録から3日間は無料（`entitlements` を auth.users のトリガーが作る）。
- 同期: `docs` テーブルに `profiles` / `rec.<子どもid>` / `content` を JSON で置く。端末で保存するたびに 1.5秒後にまとめて送る（`cloudPush`→`flushQueue`、オフラインは `jibun.syncq` に貯めて再送）。ログイン時に `pullAll` で新しい方にそろえ、変わっていたら reload。ログアウトで端末の `jibun.*` を消す。
- 利用権: `entitlements`（status: trial/active/past_due/canceled）。期限切れなら `gated()` が true になり、学習画面は開けず「購入する」へ。オフライン時は7日以内の cache で判定。
- 購入: Edge Function `checkout`（登録から3日以内なら trial 30日）→ Stripe Checkout → `?paid=1` で戻る。`stripe-webhook` が entitlements を更新。`portal` で解約・カード変更。
- 値段（2026-12-11〜）は子どもの人数ごと: 1人目 月2,200円／年22,000円、2人目から 1人 月1,100円／年11,000円。Stripe は段階料金（graduated）の値段2つを `tools/stripe_prices.sh` で作り、lookup_key `jibun_month_v2`／`jibun_year_v2` で `checkout` が探す（Secrets の価格IDは使わない）。数量＝人数。`entitlements.kids` に買った人数（`0002_kids.sql`）。購入後に子どもを足すと `seats` で数量を変える（日割り）。テスト: `launch.json` の `jibun-mock`（8768）で `?mock=trial` ／ `?mock=active&kids=2`
- サーバ側は `supabase/`（migrations と functions）。デプロイは `supabase link` → `supabase db push` → `supabase functions deploy`。秘密の鍵は Supabase の Secrets（登録手順書 B-7）。

## まだ無いもの（プランの第2段階以降）
- 特商法・規約・プライバシーポリシーのページ、紹介ページ、デモ動画
- 写真の自動読み取り（サーバ経由の Claude API）
- 小1・小3 の運営側の型ライブラリ、答えの種類 `ratio`（比）、座標の答え
- 細部の文言辞書化（結果パネル・クエスト・ヘルプ）
