// じぶんドリル 型ライブラリ: 小2 さんすう（文章題・時計・長さ・かさ・たし算の くふう ＋ ちょうせん）
// すずドリル v45 の TYPES/UNITS/GEN/LESSONS/SCHOOL/HINTS を そのまま 移した もの。検証は node tools/verify.js e2 math 400
PACKS.register('e2', 'math', function (H) {
  var ri = H.ri, ch = H.ch, gd = H.gd, step5 = H.step5, num = H.num, pair = H.pair, pk = H.pk, P = H.P, tm = H.tm;
  var boxes = H.boxes, TMIN5 = H.TMIN5, tmod = H.tmod, tmt = H.tmt, clockSVG = H.clockSVG, rulerSVG = H.rulerSVG, qpic = H.qpic;
  var TYPES = {"awasete":{"name":"あわせて いくつ","unit":"tashihiki"},"fueru":{"name":"ふえると いくつ","unit":"tashihiki"},"nokori":{"name":"のこりは いくつ","unit":"tashihiki"},"chigai":{"name":"ちがいは いくつ","unit":"tashihiki"},"mittsu":{"name":"3つの 数","unit":"tashihiki"},"hajime":{"name":"はじめは いくつ","unit":"tashihiki"},"ikutsu_tsukatta":{"name":"いくつ つかった","unit":"tashihiki"},"kago":{"name":"かご＋ばら","unit":"tashihiki"},"sorezore":{"name":"それぞれ 〜ずつ","unit":"tashihiki"},"dochira":{"name":"どちらが どれだけ 多い","unit":"tashihiki"},"ookii_hou":{"name":"多い ほうは いくつ","unit":"zu"},"chiisai_hou":{"name":"少ない ほうは いくつ","unit":"zu"},"toshi":{"name":"年れい","unit":"zu"},"nanbanme":{"name":"なんばんめ と ぜんぶ","unit":"narabi"},"ryougawa":{"name":"まえから・うしろから","unit":"narabi"},"mae_ushiro":{"name":"まえ・うしろ・自分","unit":"narabi"},"aida":{"name":"いちれつの あいだの 数","unit":"narabi"},"wa":{"name":"わの あいだの 数","unit":"narabi"},"nagasa_tashi":{"name":"長さの たし算","unit":"nagasa"},"nagasa_hiki":{"name":"長さの ひき算","unit":"nagasa"},"nagasa_chigai":{"name":"長さの ちがい","unit":"nagasa"},"m_cm_tashi":{"name":"mと cmの たし算","unit":"nagasa"},"m_cm_hiki":{"name":"mと cmの ひき算","unit":"nagasa"},"kasa_tashi":{"name":"かさの たし算","unit":"kasa"},"kasa_hiki":{"name":"かさの ひき算","unit":"kasa"},"jikoku_ato":{"name":"○分後の 時こく","unit":"toki"},"jikoku_mae":{"name":"○分前の 時こく","unit":"toki"},"jikan":{"name":"かかった 時間","unit":"toki"},"kakezan":{"name":"1つ分 × いくつ分","unit":"kakezan"},"bai":{"name":"○ばい","unit":"kakezan"},"kakezan_tashi":{"name":"かけ算と たし算","unit":"kakezan"},"okane":{"name":"おつり","unit":"okane"},"hyaku":{"name":"100が いくつ","unit":"okane"},"hanbun":{"name":"半分","unit":"okane"}};
  var LESSONS = {"kago":{"title":"かご＋ばら の もんだい","why":"かごや はこの 中身を ぜんぶ たしてから、ばらの 分を たします。それから 食べた 分を ひきます。「一人 2こずつ」の ときは、食べた 数も 2+2+2… で 先に 出します。","ex":["1かご 6こ が 2かご → <em>6+6=12</em>","ばらの 3こを たして <em>12+3=15</em>","5人が 1こずつ 食べたので <em>15-5=10</em>","こたえ <em>10こ</em>"],"ng":"1かご分だけで <b>6-5</b> と しない。かごが 2つなら 2かご分を たす。"},"sorezore":{"title":"「それぞれ 〜ずつ」の もんだい","why":"「あさと ひるに それぞれ 7こずつ」は、あさに 7こ、ひるに 7こ。ぜんぶで 2回 へって います。だから ひき算も 2回 します。","ex":["<em>53-7=46</em>","つづけて <em>46-7=39</em>","こたえ <em>39こ</em>"],"ng":"1回だけ ひいて <b>46</b> で 止まらない。「それぞれ」は 2人分・2回分。"},"dochira":{"title":"「どちらが どれだけ 多い」の もんだい","why":"ひき算を 2回 します。①あわせた 数から わかって いる ほうを ひいて、もう一方の 数を 出す。②大きい ほうから 小さい ほうを ひく。③「どちらが」も こたえに 書く。","ex":["金魚の 数 → <em>120-40=80</em>","くらべる → <em>80-40=40</em>","こたえ <em>金魚が 40ぴき 多い</em>"],"ng":"1回目の <b>80</b> を こたえに しない。多い ほうの 名前も まちがえない。"},"aida":{"title":"いちれつの「あいだの 数」","why":"れつに ならんだ 人の あいだの 数は、人数より 1 少ない（○|○|○ は 3人で あいだ 2つ）。そこに 1人ずつ 入るので、もとの 人数に あいだの 数を たします。","ex":["あいだ → <em>35-1=34</em>","みんなで → <em>35+34=69</em>","こたえ <em>69人</em>"],"ng":"<b>35-1=34</b> で 止まらない（人は ふえる）。あいだの 数を 出した しきも 書く。"},"wa":{"title":"わ（丸）の「あいだの 数」","why":"わに なると、さいごの 人と さいしょの 人も となり合います。だから あいだの 数は 人数と 同じ。いちれつ（−1）と ちがう ところです。","ex":["36人が わ → あいだも <em>36</em>","みんなで → <em>36+36=72</em>","こたえ <em>72人</em>"],"ng":"いちれつと 同じに <b>36-1=35</b> と しない。"},"nagasa_hiki":{"title":"長さの ひき算（cm と mm）","why":"cmは cmどうし、mmは mmどうしで ひきます。ひっさんは cmと mmを たてに そろえて 書きます。mmが 0に なったら、cmだけ 書きます。","ex":["cm → <em>15-5=10</em>　mm → <em>8-5=3</em>","こたえ <em>10cm3mm</em>","57cm9mm − 6cm9mm なら mmは 0 → こたえ <em>51cm</em>"],"ng":"mmの ひき算を <b>8-5=4</b> の ように ずらさない。<b>51cm0mm</b> とは 書かない。"},"nagasa_tashi":{"title":"長さの たし算（くり上がり）","why":"mmどうしを たして 10を こえたら、10mm を 1cm に くり上げます。cmどうしを たした 数に、その 1cm を たします。","ex":["mm → <em>4+8=12mm → 1cm2mm</em>","cm → <em>23+7=30</em>","あわせて <em>31cm2mm</em>"],"ng":"<b>30cm12mm</b> の まま 書かない。"},"toshi":{"title":"年れいの もんだい","why":"「きょ年 7さい」と 書いて あったら、今は 1つ ふえて 8さい。先に 今の 年れいを 出してから、とし上の 分を たします。しきは 2つ。","ex":["今の わたし → <em>7+1=8</em>","姉は 7さい 上 → <em>8+7=15</em>","こたえ <em>15さい</em>"],"ng":"きょ年の ままで <b>7+7=14</b> と しない。"},"mae_ushiro":{"title":"まえと うしろと 自分","why":"まえの 人と うしろの 人を たしただけでは、自分が 入って いません。さいごに +1 します。○○○○○○ ● ○○○○○ の 図を かくと たしかめられます。","ex":["<em>6+5+1=12</em>","こたえ <em>12人</em>"],"ng":"<b>6+5=11</b> で 止まらない。「ならんで いる 人 ぜんぶ」には 自分も 入る。"},"awasete":{"title":"「あわせて いくつ」の もんだい","why":"2つの 数を 1つに まとめる ときは たし算です。「あわせて」「ぜんぶで」「みんなで」が 合図。大きい 数と 小さい 数の どちらが 先でも こたえは 同じです。","ex":["赤い 花 24本と 白い 花 18本 → <em>24+18=42</em>","こたえ <em>42本</em>"],"ng":"「ちがい」と まちがえて <b>24-18</b> と しない。"},"fueru":{"title":"「ふえると いくつ」の もんだい","why":"はじめの 数に、ふえた 数を たします。「のって きました」「もらいました」「さきました」は ふえる 合図です。","ex":["はじめ 17人、8人 のって きた → <em>17+8=25</em>","こたえ <em>25人</em>"],"ng":"「のって きた」を ひき算に しない。"},"nokori":{"title":"「のこりは いくつ」の もんだい","why":"はじめの 数から、つかった 数を ひきます。一の位が ひけない ときは 十の位から 10 くり下げます。ひっさんは 位を たてに そろえて。","ex":["42まい あって 15まい つかった → <em>42-15=27</em>","一の位：2から 5は ひけないので 12-5=7、十の位：3-1=2"],"ng":"一の位を 上下 逆に <b>5-2=3</b> と ひかない。"},"chigai":{"title":"「ちがいは いくつ」の もんだい","why":"2つの 数が 両方 わかって いるので、大きい ほうから 小さい ほうを ひきます。こたえには「どちらが」も 書きます。","ex":["りんご 36こ、みかん 24こ → <em>36-24=12</em>","こたえ <em>りんごが 12こ 多い</em>"],"ng":"小さい ほうから ひこうと しない。「どちらが」を 書き忘れない。"},"mittsu":{"title":"「3つの 数」の もんだい","why":"前から じゅんに たします。10の まとまりが 作れる 2つを 先に たすと らくに なります（12+8=20 の ように）。","ex":["<em>12+8=20</em>","<em>20+5=25</em>","こたえ <em>25人</em>"],"ng":"3つ目の 数を たし忘れない。"},"hajime":{"title":"「はじめは いくつ」の もんだい","why":"はじめの 数が わからない ときは、テープ図に かきます。へって のこった なら「のこり＋へった数」。ふえて なった なら「なった数−ふえた数」。文の 動きと 反対の 計算に なります。","ex":["13こ 食べて のこり 19こ → はじめは <em>19+13=32</em>","12こ もらって ぜんぶで 47こ → はじめは <em>47-12=35</em>"],"ng":"「食べた」に つられて <b>19-13</b> と しない。図を かいて たしかめる。"},"ikutsu_tsukatta":{"title":"「いくつ つかった」の もんだい","why":"へった 数は「はじめ−のこり」。ふえた 数は「なった数−はじめ」。どちらも 大きい ほうから 小さい ほうを ひきます。","ex":["45まい あって のこり 28まい → つかったのは <em>45-28=17</em>","こたえ <em>17まい</em>"],"ng":"<b>45+28</b> と たさない。"},"ookii_hou":{"title":"「多い ほうは いくつ」の もんだい","why":"「みかんは りんごより 6こ 多い」→ みかんの テープは りんごより 6こ 長い。りんごが わかって いれば、みかんは りんご＋6。","ex":["りんご 15こ、みかんは 6こ 多い → <em>15+6=21</em>","こたえ <em>21こ</em>"],"ng":"「多い」を 見て ひき算に しない。どちらが 多いのか 図で たしかめる。"},"chiisai_hou":{"title":"「少ない ほうは いくつ」の もんだい","why":"「みかんは りんごより 6こ 多い」で、わかって いるのが みかんなら、りんごは みかん−6。「多い」と 書いて あっても、もとめる ほうが 少ないなら ひき算です。","ex":["みかん 21こ、みかんは りんごより 6こ 多い → りんごは <em>21-6=15</em>","こたえ <em>15こ</em>"],"ng":"「多い＝たし算」と 思い込まない。もとめる ほうが 長い テープか 短い テープか を 見る。"},"nanbanme":{"title":"「なんばんめ」と「ぜんぶで」","why":"「まえから 7ばんめ」には 自分が 入って います。だから うしろの 人数を たすだけで ぜんぶの 人数に なります。","ex":["まえから 7ばんめ、うしろに 5人 → <em>7+5=12</em>","こたえ <em>12人</em>"],"ng":"自分の 分を <b>+1</b> して しまわない（7ばんめに 自分が 入って いる）。"},"ryougawa":{"title":"「まえから○ばんめ・うしろから○ばんめ」","why":"まえから 数えても うしろから 数えても、自分は 1回ずつ 数えられて います。たすと 自分を 2回 数えて しまうので、1 ひきます。","ex":["まえから 6ばんめ、うしろから 4ばんめ → <em>6+4=10</em>","自分を 2回 数えたので <em>10-1=9</em>","こたえ <em>9人</em>"],"ng":"<b>6+4=10</b> の まま こたえに しない。○を かいて たしかめる。"},"nagasa_chigai":{"title":"「長さの ちがい」の もんだい","why":"長い ほうから 短い ほうを ひきます。cmどうしで 計算し、こたえには「どちらが」を 書きます。","ex":["赤 24cm、青 17cm → <em>24-17=7</em>","こたえ <em>赤い テープが 7cm 長い</em>"],"ng":"「どちらが」を 書き忘れない。"},"m_cm_tashi":{"title":"mと cmの たし算","why":"cmどうしを たして 100を こえたら、100cm を 1m に くり上げます。1m=100cm を おぼえて おきましょう。","ex":["1m70cm＋45cm → cm：<em>70+45=115cm</em>","115cm は <em>1m15cm</em>","1m＋1m15cm＝<em>2m15cm</em>"],"ng":"<b>1m115cm</b> の まま 書かない。"},"m_cm_hiki":{"title":"mと cmの ひき算","why":"cmが ひけない ときは、1m を 100cm に くずして たします。","ex":["2m30cm−80cm → 30から 80は ひけない","1m を くずして <em>1m130cm−80cm=1m50cm</em>"],"ng":"「30−80 が できない」で 止まらない。1m を くずす。"},"kasa_tashi":{"title":"かさの たし算（L と dL）","why":"dLどうし、Lどうしを たします。dLが 10に なったら 1L に くり上げ。1L=10dL です。","ex":["1L3dL＋2L5dL → dL：<em>3+5=8</em>　L：<em>1+2=3</em>","こたえ <em>3L8dL</em>"],"ng":"Lと dLを まぜて <b>1+3+2+5</b> と しない。"},"kasa_hiki":{"title":"かさの ひき算（L と dL）","why":"dLが ひけない ときは、1L を 10dL に くずします。","ex":["3L2dL−1L5dL → 2から 5は ひけない","1L を くずして <em>2L12dL−1L5dL=1L7dL</em>"],"ng":"<b>2−5</b> で 止まらない。"},"jikoku_ato":{"title":"「○分後」の 時こく","why":"分どうしを たして、60分に なったら 1時間 すすめます。時計の 長い はりを うごかして たしかめましょう。","ex":["9時40分の 30分後 → <em>40+30=70分</em>","70分＝1時間10分 → <em>10時10分</em>"],"ng":"<b>9時70分</b> と 書かない。"},"jikoku_mae":{"title":"「○分前」の 時こく","why":"分が ひけない ときは、1時間 もどして 60分 たしてから ひきます。","ex":["10時10分の 35分前 → 10から 35は ひけない","9時70分と 考えて <em>70-35=35</em> → <em>9時35分</em>"],"ng":"<b>10−35</b> で 止まらない。"},"jikan":{"title":"「かかった 時間」","why":"「時こく」は 時計の さす ところ、「時間」は その あいだの 長さです。おわりまで 長い はりが どれだけ すすんだかを 数えます。","ex":["8時30分から 9時10分まで → 9時まで <em>30分</em>、そこから <em>10分</em>","あわせて <em>40分</em>"],"ng":"時こくと 時間を まぜない。「なん分」と きかれたら 分で こたえる。"},"kakezan":{"title":"「1つ分 × いくつ分」の かけ算","why":"しきは（1つ分の 数）×（いくつ分）。「4こずつ 5はこ」なら 4×5。こたえは 同じでも、しきの じゅんばんに いみが あります。","ex":["1はこ 4こ が 5はこ → <em>4×5=20</em>","こたえ <em>20こ</em>"],"ng":"<b>5×4</b> と 書かない（1つ分が 先）。<b>4+5</b> に しない。"},"bai":{"title":"「○ばい」の もんだい","why":"「4ばい」は 4つ分と 同じ こと。だから かけ算です。6cmの 4ばい → 6×4。","ex":["<em>6×4=24</em>","こたえ <em>24cm</em>"],"ng":"<b>6+4</b> と しない。"},"kakezan_tashi":{"title":"かけ算と たし算・ひき算","why":"まず かけ算で まとまりの 数を 出します。それから ばらの 数を たしたり、食べた 数を ひいたり します。しきは 2つ。","ex":["5こ入り 3ふくろ → <em>5×3=15</em>","ばら 4こ を たして <em>15+4=19</em>"],"ng":"<b>5×(3+4)</b> の ように ばらを ふくろの 数に たさない。"},"okane":{"title":"「おつり」の もんだい","why":"おつりは「はらった お金 − ねだん」。100円で 買うなら 100 から ひきます。くり下がりに 気を つけて。","ex":["100円で 65円の えんぴつ → <em>100-65=35</em>","こたえ <em>35円</em>"],"ng":"<b>65−100</b> と 書かない。"},"hyaku":{"title":"「100が いくつ、10が いくつ」","why":"100円玉の 数は 百の位、10円玉の 数は 十の位、1円玉の 数は 一の位に なります。","ex":["100円玉 3こ、10円玉 8こ、1円玉 5こ → <em>300+80+5=385</em>","こたえ <em>385円</em>"],"ng":"こ数を そのまま <b>3+8+5=16</b> と たさない。"},"hanbun":{"title":"「半分（1/2）」の もんだい","why":"半分は、同じ 数に 2つに 分けた 1つ分。「○＋○ が もとの 数」に なる ○を さがします。","ex":["16この 半分 → <em>8+8=16</em> だから <em>8</em>","こたえ <em>8こ</em>"],"ng":"<b>16−2</b> と しない。"}};
  var UNITS = [{"id":"tashihiki","name":"たし算と ひき算","keys":["awasete","fueru","nokori","chigai","mittsu","hajime","ikutsu_tsukatta","kago","sorezore","dochira"]},{"id":"zu","name":"図を つかって かんがえる","keys":["ookii_hou","chiisai_hou","toshi"]},{"id":"narabi","name":"ならび方・数え方","keys":["nanbanme","ryougawa","mae_ushiro","aida","wa"]},{"id":"nagasa","name":"長さ","keys":["nagasa_tashi","nagasa_hiki","nagasa_chigai","m_cm_tashi","m_cm_hiki"]},{"id":"kasa","name":"かさ","keys":["kasa_tashi","kasa_hiki"]},{"id":"toki","name":"時こくと 時間","keys":["jikoku_ato","jikoku_mae","jikan"]},{"id":"kakezan","name":"かけ算","keys":["kakezan","bai","kakezan_tashi"]},{"id":"okane","name":"お金と 数","keys":["okane","hyaku","hanbun"]}];
  var TYPE_ORDER = ["awasete","fueru","nokori","chigai","mittsu","hajime","ikutsu_tsukatta","kago","sorezore","dochira","ookii_hou","chiisai_hou","toshi","nanbanme","ryougawa","mae_ushiro","aida","wa","nagasa_tashi","nagasa_hiki","nagasa_chigai","m_cm_tashi","m_cm_hiki","kasa_tashi","kasa_hiki","jikoku_ato","jikoku_mae","jikan","kakezan","bai","kakezan_tashi","okane","hyaku","hanbun"];
  var CHOSEN_TYPES = [
    ['wasa', 'あわせて と ちがい から'],
    ['kasane', 'かさねて つなぐ'],
    ['wakeru', '同じ 数ずつ 分ける'],
    ['nanbanme_gyaku', 'うしろから なんばんめ'],
    ['jikan_h', '休みを はさんだ 時こく'],
    ['kake_gyaku', '1つ分を もとめる']
  ];
  CHOSEN_TYPES.forEach(function (c) { TYPES[c[0]] = { name: c[1], unit: 'chosen' }; TYPE_ORDER.push(c[0]); });
  // v35: 学校の 宿題プリント（9/14・9/16・9/17・9/18）から ふやした 型
  var ADD_TYPES = [
    ['tokei_yomi', '時計を よむ', 'toki'],
    ['tokei_mae', '時計を 見て ○分前', 'toki'],
    ['tokei_ato', '時計を 見て ○時間後', 'toki'],
    ['tokei_zure', 'おくれて いる 時計', 'toki'],
    ['jikan_ade', 'あと なん分で ○時', 'toki'],
    ['cm_mm', 'cmと mmの かんけい', 'nagasa'],
    ['kufu_tashi', 'たし算の くふう', 'tashihiki'],
    ['l_dl', 'Lと dLの かんけい', 'kasa'],
    ['dl_ml', 'dLと mLの かんけい', 'kasa'],
    ['kasa_box', 'dLに そろえて 計算', 'kasa'],
    ['monosashi', 'ものさしを よむ', 'nagasa']
  ];
  ADD_TYPES.forEach(function (t) {
    TYPES[t[0]] = { name: t[1], unit: t[2] };
    TYPE_ORDER.push(t[0]);
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === t[2]) UNITS[i].keys.push(t[0]);
  });
  LESSONS.tokei_yomi = { title: '時計を よむ', why: 'みじかい はりが「なん時」、長い はりが「なん分」。長い はりの 小さい めもりは 1分、数字の ところは 5分ずつ すすみます（1が 5分、2が 10分…）。みじかい はりは 数字と 数字の あいだに あることが 多いので、<b>すぎた ほうの 数字</b>を よみます。', ex: ['長い はりが 6 → <em>30分</em>', 'みじかい はりが 8と9の あいだ → <em>8時</em>', 'こたえ <em>8時30分</em>'], ng: 'みじかい はりが 9に 近いからと <b>9時</b>と しない。まだ 8時を すぎた ところ。', try: { gen: true } };
  LESSONS.tokei_mae = { title: '時計を 見て「○分前」', why: 'まず 時計を よんで 時こくを 出します。それから 分を ひきます。ひけない ときは 1時間 もどして 60分 たしてから ひきます。', ex: ['時計が 10時10分、35分前', '10から 35は ひけないので <em>9時70分</em>と 考える', '<em>70-35=35</em> → こたえ <em>9時35分</em>'], ng: '時計を よみまちがえない。長い はりの 数字は ×5。', try: { gen: true } };
  LESSONS.tokei_ato = { title: '時計を 見て「○時間はん後」', why: '「1時間はん」は <b>1時間30分</b>の こと。時間を 先に たして、そのあと 分を たします。分が 60を こえたら 1時間 くり上げます。', ex: ['時計が 10時30分、2時間はん後', '時間 → <em>10+2=12時</em>', '分 → <em>30+30=60分</em> = 1時間 くり上げ', 'こたえ <em>1時</em>'], ng: '「はん」を 50分だと しない。はんは 30分。', try: { gen: true } };
  LESSONS.tokei_zure = { title: 'おくれて いる・すすんで いる 時計', why: '<b>おくれて いる</b> 時計は、本当の 時こくより 前を さして います。だから 正しい 時こくは <b>時計＋おくれた 分</b>。<b>すすんで いる</b> 時計は 先を さして いるので <b>時計−すすんだ 分</b>です。', ex: ['時計が 2時23分で 11分 おくれて いる', '<em>2時23分 + 11分 = 2時34分</em>', 'すすんで いる ときは <em>2時23分 − 11分 = 2時12分</em>'], ng: 'おくれて いるのに ひいて しまわない。「おくれ＝まだ 足りない → たす」と おぼえる。', try: { gen: true } };
  LESSONS.jikan_ade = { title: '「あと なん分で ○時」', why: '1時間は 60分。いまの 分を 60から ひくと、つぎの ちょうどの 時までの 時間が 出ます。', ex: ['いま 5時10分', '<em>60-10=50</em>', 'こたえ <em>50分</em>'], ng: '「あと なん分」と きかれて 時こくを こたえない。こたえは 分の 長さ。', try: { gen: true } };
  LESSONS.kufu_tashi = { title: 'たし算の くふう', why: 'たす じゅんばんを かえても こたえは 同じです。だから <b>さきに 10（20・30…）の まとまりを 作る</b>と、あん算で できます。かっこの ある しきは <b>かっこの 中から さきに</b> 計算します。', ex: ['8 ＋ （9 ＋ 1）', 'さきに かっこの 中 → <em>9+1=10</em>', 'のこりは そのまま → <em>8 ＋ 10</em>', 'こたえ <em>18</em>'], ng: 'ますに <b>かっこの 中の 2つの 数</b>（9 と 1）を 書かない。①は <b>かっこの 外の 数</b>、②は <b>かっこの 中を たした こたえ</b>。', try: { gen: true } };
  LESSONS.l_dl = { title: 'Lと dLの かんけい', why: '<b>1L ＝ 10dL</b>。Lを dLに するときは ×10、dLを Lに するときは 10の まとまりが いくつ あるかを 見ます。3L5dL なら 30dLと 5dL で 35dL。', ex: [kasaChartSVG(), '<em>4L = 40dL</em>', '<em>60dL = 6L</em>', '<em>3L5dL = 35dL</em>', '<em>47dL = 4L7dL</em>'], ng: '3L5dL を <b>8dL</b>（3+5）と しない。Lは 10ばいして から たす。', try: { gen: true } };
  LESSONS.dl_ml = { title: 'dLと mLの かんけい', why: '<b>1dL ＝ 100mL</b>、<b>1L ＝ 1000mL</b>。dLを mLに するときは ×100。mLを dLに するときは 100の まとまりが いくつ あるかを 見ます。350mL なら 300mLで 3dL、のこり 50mL。', ex: [kasaChartSVG(), '<em>7dL = 700mL</em>', '<em>1L = 1000mL</em>', '<em>500mL = 5dL</em>', '<em>350mL = 3dL50mL</em>'], ng: '1L を <b>100mL</b>と しない。1Lは 10dL なので 1000mL。', try: { gen: true } };
  LESSONS.kasa_box = { title: 'dLに そろえて 計算する', why: 'たんいが まざって いる ときは、<b>ぜんぶ dLに そろえて</b>から 計算すると かんたんです。① まず それぞれを dLに なおす ② dLどうしで 計算する ③ こたえを LとdL に もどす。この じゅんに □を うめます。', ex: [kasaChartSVG(), '4L4dL ＋ 6dL → <em>44dL ＋ 6dL</em>', '<em>44+6=50dL</em>', '<em>50dL = 5L</em>', '6L7dL − 700mL → <em>67dL − 7dL = 60dL = 6L</em>'], ng: 'Lと dLを そのまま たさない。700mL を <b>700dL</b>と しない（100mLで 1dL なので 7dL）。', try: { gen: true } };
  LESSONS.cm_mm = { title: 'cmと mmの かんけい', why: '<b>1cm = 10mm</b>。cmを mmに するときは ×10、mmを cmに するときは 10の まとまりが いくつ あるかを 見ます。2cm8mm なら 20mm と 8mm で 28mm。', ex: ['<em>5cm = 50mm</em>', '<em>29mm = 2cm9mm</em>', '<em>6cm8mm = 68mm</em>'], ng: '6cm8mm を <b>14mm</b>（6+8）と しない。cmは 10ばいして から たす。', try: { gen: true } };
  LESSONS.monosashi = { title: 'ものさしを よむ', why: '大きい めもり（数字）が cm、その あいだの 小さい めもりが mm で、1cmの 中に 10こ あります。線の はしが どの めもりに あるかを 見て、cmを よんでから のこりの 小さい めもりを 数えます。', ex: ['数字の 7を すぎて 小さい めもり 5つめ', '→ <em>7cm5mm</em>'], ng: '0から はかりはじめて いるかを たしかめる。めもりの まん中の 長い 線（5mm）を 1cmと まちがえない。', try: { gen: true } };
  UNITS.push({ id: 'chosen', name: 'ちょうせん（はってん）', keys: CHOSEN_TYPES.map(function (c) { return c[0]; }) });
  var DEFAULT_WEAK = ['dochira', 'aida', 'sorezore'];   // the paper tests' misses, used until records exist
  var NAMES = ['ゆい', 'そら', 'はると', 'みお', 'りく', 'さくら', 'ゆうと', 'あおい', 'ひなた', 'けん'];
  function NM(r) { return ch(r, NAMES) + 'さん'; }
  var THINGS = [['りんご', 'こ'], ['みかん', 'こ'], ['あめ', 'こ'], ['シール', 'まい'], ['色紙', 'まい'], ['えんぴつ', '本'], ['ノート', 'さつ'], ['クッキー', 'こ'], ['カード', 'まい'], ['たまご', 'こ'], ['おはじき', 'こ'], ['ボール', 'こ']];
  var PAIRS = [['赤い 花', '白い 花', '本', 'さいて います', 'さいて いますか'], ['男の子', '女の子', '人', 'います', 'いますか'], ['りんご', 'みかん', 'こ', 'あります', 'ありますか'], ['赤い おはじき', '青い おはじき', 'こ', 'あります', 'ありますか'], ['絵本', 'ずかん', 'さつ', 'あります', 'ありますか'], ['白い たまご', '茶色い たまご', 'こ', 'あります', 'ありますか'], ['車', 'じてん車', 'だい', 'あります', 'ありますか'], ['星の シール', 'ハートの シール', 'まい', 'あります', 'ありますか']];
  var TAPES = [['赤い', '青い', 'テープ'], ['白い', '黄色い', 'リボン'], ['長い', 'みじかい', 'ひも'], ['青い', '赤い', 'テープ']];
  var GEN = {};

  // --- たし算の くふう（学校の 計算小テスト 2-④ ⑮〜⑳ より）10の まとまりを 先に 作る ---
  GEN.kufu_tashi = function (r) {
    var round = ch(r, gd([10, 10, 10, 20], [10, 20, 20, 30, 40], [20, 30, 40, 50, 60, 70]));
    var b = ri(r, 1, round - 1), c = round - b, a = ri(r, 2, gd(99 - round, 99, 99));
    var kind = gd(ri(r, 0, 1), ri(r, 0, 2), ri(r, 0, 2)), T = a + round;
    var B3 = function (x, y) { return boxes([{ v: x, u: '', lab: '①' }, { v: y, u: '', lab: '②' }, { v: T, u: '', lab: '③' }]); };
    if (kind === 0) return { t: a + ' ＋ （' + b + ' ＋ ' + c + '） ＝ ① ＋ ② ＝ ③',
      s: ['さきに かっこの 中　' + b + '+' + c + '=' + round, a + '+' + round + '=' + T], ans: B3(a, round) };
    if (kind === 1) return { t: '（' + b + ' ＋ ' + c + '） ＋ ' + a + ' ＝ ① ＋ ② ＝ ③',
      s: ['さきに かっこの 中　' + b + '+' + c + '=' + round, round + '+' + a + '=' + T], ans: B3(round, a) };
    return { t: b + ' ＋ ' + a + ' ＋ ' + c + '　（' + round + 'の まとまりを さきに）＝ ① ＋ ② ＝ ③',
      s: ['じゅんばんを かえて　' + b + '+' + c + '=' + round, round + '+' + a + '=' + T], ans: B3(round, a) };
  };

  // --- かさ の たんい（学校の 計算小テスト 2-④ より）1L=10dL / 1dL=100mL / 1L=1000mL ---
  function kasaChartSVG() {
    var s = '<svg viewBox="0 0 300 150" class="kasachart" role="img" aria-label="1Lと 1dLと 1mLの ひょう">';
    s += '<text x="4" y="16" font-size="13" font-family="sans-serif" fill="#2b2620">1L を 10こに わけると 1dL</text>';
    s += '<rect x="4" y="24" width="280" height="34" fill="#dff1fb" stroke="#2b2620" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + (4 + i * 28) + ' 24 v34" stroke="#2b2620" stroke-width="1.4"/>';
    s += '<text x="18" y="46" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#2b2620">1dL</text>';
    s += '<text x="150" y="74" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#6f695d">1L ＝ 10dL</text>';
    s += '<text x="4" y="98" font-size="13" font-family="sans-serif" fill="#2b2620">1dL を 100こに わけると 1mL</text>';
    s += '<rect x="4" y="106" width="28" height="30" fill="#dff1fb" stroke="#2b2620" stroke-width="2"/>';
    s += '<text x="40" y="126" font-size="13" font-family="sans-serif" fill="#2b2620">1dL ＝ 100mL　　1L ＝ 1000mL</text>';
    return s + '</svg>';
  }
  GEN.l_dl = function (r) {
    var kind = ri(r, 0, 3);
    if (kind === 0) { var a = gd(ch(r, [1, 2, 3, 5]), ri(r, 2, 9), ri(r, 2, 40)); return P(a + 'L は なんdL ですか。', ['1L = 10dL', a + 'L = ' + (a * 10) + 'dL'], num(a * 10, 'dL')); }
    if (kind === 1) { var b = gd(ch(r, [20, 30, 50]), ri(r, 2, 9) * 10, ri(r, 2, 40) * 10); return P(b + 'dL は なんL ですか。', ['10dLで 1L', b + 'dL = ' + (b / 10) + 'L'], num(b / 10, 'L')); }
    if (kind === 2) { var c = ri(r, 1, gd(5, 12, 40)), d = ri(r, 1, 9); return P(c + 'L' + d + 'dL は なんdL ですか。', [c + 'L = ' + (c * 10) + 'dL', (c * 10) + '+' + d + '=' + (c * 10 + d)], num(c * 10 + d, 'dL')); }
    var e = ri(r, 1, gd(5, 12, 40)), f = ri(r, 1, 9), v = e * 10 + f;
    return P(v + 'dL は なんLなんdL ですか。', ['10dLで 1L', v + 'dL = ' + e + 'L' + f + 'dL'], pair(e, f, 'L', 'dL'));
  };
  GEN.dl_ml = function (r) {
    var kind = ri(r, 0, 3);
    if (kind === 0) { var a = gd(ch(r, [1, 2, 3, 5]), ri(r, 2, 9), ri(r, 2, 9)); return P(a + 'dL は なんmL ですか。', ['1dL = 100mL', a + 'dL = ' + (a * 100) + 'mL'], num(a * 100, 'mL')); }
    if (kind === 1) { var b = gd(1, ri(r, 1, 3), ri(r, 1, 6)); return P(b + 'L は なんmL ですか。', ['1L = 10dL = 1000mL', b + 'L = ' + (b * 1000) + 'mL'], num(b * 1000, 'mL')); }
    if (kind === 2) { var c = ri(r, 2, 9) * 100; return P(c + 'mL は なんdL ですか。', ['100mLで 1dL', c + 'mL = ' + (c / 100) + 'dL'], num(c / 100, 'dL')); }
    var d2 = ri(r, 1, 9), e2 = gd(50, ch(r, [20, 50, 70]), ri(r, 1, 9) * 10), v2 = d2 * 100 + e2;
    return P(v2 + 'mL は なんdLなんmL ですか。', ['100mLで 1dL', v2 + 'mL = ' + d2 + 'dL' + e2 + 'mL'], pair(d2, e2, 'dL', 'mL'));
  };
  function kasaTail(S, n1, n2) {   // わりきれる ときは 「◯L」だけ にする（学校の プリントと 同じ）
    if (S % 10 === 0) return { t: ' ＝ ' + n1 + 'L', b: [{ v: S / 10, u: 'L', lab: n1 }], s: S + 'dL=' + (S / 10) + 'L' };
    return { t: ' ＝ ' + n1 + 'L' + n2 + 'dL', b: [{ v: Math.floor(S / 10), u: 'L', lab: n1 }, { v: S % 10, u: 'dL', lab: n2 }], s: S + 'dL=' + Math.floor(S / 10) + 'L' + (S % 10) + 'dL' };
  }
  GEN.kasa_box = function (r) {
    var kind = ri(r, 0, 2), top = gd(5, 9, 20);
    if (kind === 0) {   // 4L4dL ＋ 6dL ＝ ①dL ＋ ②dL ＝ ③dL ＝ ④L⑤dL
      var a = ri(r, 1, top), b = ri(r, 1, 9), c = ri(r, 1, 9), A = a * 10 + b, S = A + c, tl = kasaTail(S, '④', '⑤');
      return { t: a + 'L' + b + 'dL ＋ ' + c + 'dL ＝ ①dL ＋ ②dL ＝ ③dL' + tl.t,
        s: [a + 'L' + b + 'dL=' + A + 'dL', A + '+' + c + '=' + S, tl.s],
        ans: boxes([{ v: A, u: 'dL', lab: '①' }, { v: c, u: 'dL', lab: '②' }, { v: S, u: 'dL', lab: '③' }].concat(tl.b)) };
    }
    if (kind === 1) {   // 8L6dL − 4L3dL ＝ ①dL − ②dL ＝ ③dL ＝ ④L⑤dL
      var a2 = ri(r, 2, top), b2 = ri(r, 1, 9), c2 = ri(r, 1, a2 - 1), d2 = ri(r, 0, 9);
      var A2 = a2 * 10 + b2, B2 = c2 * 10 + d2, S2 = A2 - B2, tl2 = kasaTail(S2, '④', '⑤');
      return { t: a2 + 'L' + b2 + 'dL − ' + c2 + 'L' + (d2 ? d2 + 'dL' : '') + ' ＝ ①dL − ②dL ＝ ③dL' + tl2.t,
        s: [a2 + 'L' + b2 + 'dL=' + A2 + 'dL　' + c2 + 'L' + (d2 ? d2 + 'dL' : '') + '=' + B2 + 'dL', A2 + '-' + B2 + '=' + S2, tl2.s],
        ans: boxes([{ v: A2, u: 'dL', lab: '①' }, { v: B2, u: 'dL', lab: '②' }, { v: S2, u: 'dL', lab: '③' }].concat(tl2.b)) };
    }
    var a3 = ri(r, 2, top), b3 = ri(r, 1, 9), ml = ri(r, 1, Math.min(9, b3 + 5)) * 100;   // 6L7dL − 700mL
    var A3 = a3 * 10 + b3, B3 = ml / 100, S3 = A3 - B3, tl3 = kasaTail(S3, '④', '⑤');
    return { t: a3 + 'L' + b3 + 'dL − ' + ml + 'mL ＝ ①dL − ②dL ＝ ③dL' + tl3.t,
      s: [a3 + 'L' + b3 + 'dL=' + A3 + 'dL　' + ml + 'mL=' + B3 + 'dL', A3 + '-' + B3 + '=' + S3, tl3.s],
      ans: boxes([{ v: A3, u: 'dL', lab: '①' }, { v: B3, u: 'dL', lab: '②' }, { v: S3, u: 'dL', lab: '③' }].concat(tl3.b)) };
  };

  // --- 時計（学校の 宿題プリント 9/14・時計プリント より） ---
  GEN.tokei_yomi = function (r) {
    var h = ri(r, 1, 12), m = gd(ch(r, TMIN5), ri(r, 0, 59), ri(r, 0, 59));
    var q = qpic('この 時計の 時こくは なん時なん分ですか。', clockSVG(h, m));
    q.s = ['みじかい はり → ' + h + '時　長い はり → ' + m + '分']; q.ans = pair(h, m, '時', '分');
    return q;
  };
  GEN.tokei_mae = function (r) {
    var back = ch(r, gd([10, 15, 20, 30], [25, 30, 40, 45], [35, 40, 50, 55]));
    var h = ri(r, 1, 12), m = gd(ch(r, TMIN5), ch(r, TMIN5), ri(r, 0, 59)), t = tmod(h, -back + m);
    var txt = 'この 時計の 時こくを よんで、その ' + back + '分前の 時こくを こたえましょう。';
    var q = qpic(txt, clockSVG(h, m));
    q.s = ['いまは ' + tm(h, m), tm(h, m) + ' の ' + back + '分前 = ' + tmt(t)]; q.ans = pair(t.h, t.m, '時', '分');
    return q;
  };
  GEN.tokei_ato = function (r) {
    var add = ch(r, gd([60, 90, 120], [90, 120, 150], [105, 135, 165]));
    var lab = add % 60 === 0 ? (add / 60) + '時間' : add % 60 === 30 ? Math.floor(add / 60) + '時間はん' : Math.floor(add / 60) + '時間' + (add % 60) + '分';
    var h = ri(r, 1, 12), m = gd(ch(r, TMIN5), ch(r, TMIN5), ri(r, 0, 59)), t = tmod(h, m + add);
    var txt = 'この 時計の 時こくを よんで、その ' + lab + '後の 時こくを こたえましょう。';
    var q = qpic(txt, clockSVG(h, m));
    q.s = ['いまは ' + tm(h, m), tm(h, m) + ' の ' + lab + '後 = ' + tmt(t)]; q.ans = pair(t.h, t.m, '時', '分');
    return q;
  };
  GEN.tokei_zure = function (r) {
    var d = ch(r, gd([5, 10, 11, 15], [7, 12, 13, 18], [14, 17, 23, 26])), slow = r() < 0.5;
    var h = ri(r, 1, 12), m = gd(ch(r, TMIN5), ri(r, 0, 59), ri(r, 0, 59)), t = tmod(h, slow ? m + d : m - d);
    var txt = 'この 時計は ' + d + '分 ' + (slow ? 'おくれて' : 'すすんで') + ' います。正しい 時こくは なん時なん分ですか。';
    var q = qpic(txt, clockSVG(h, m));
    q.s = ['時計は ' + tm(h, m), (slow ? 'おくれて いるので ' + d + '分 たす' : 'すすんで いるので ' + d + '分 ひく') + ' → ' + tmt(t)];
    q.ans = pair(t.h, t.m, '時', '分');
    return q;
  };
  GEN.jikan_ade = function (r) {
    var h = ri(r, 1, 11), m = ch(r, gd(TMIN5.slice(1), TMIN5.slice(1), [7, 13, 22, 38, 47, 53])), mins = 60 - m;
    var txt = 'いま ' + tm(h, m) + 'です。あと なん分で ' + tm(h + 1 > 12 ? 1 : h + 1, 0) + 'に なりますか。';
    var q = qpic(txt, clockSVG(h, m));
    q.s = ['1時間は 60分', '60 - ' + m + ' = ' + mins]; q.ans = num(mins, '分');
    return q;
  };

  // --- 長さ（学校の 宿題プリント 9/16・9/17・作図プリント より） ---
  GEN.cm_mm = function (r) {
    var kind = ri(r, 0, 2), cm = ri(r, 1, gd(9, 15, 19)), mm = ri(r, 1, 9);
    if (kind === 0) return P(cm + 'cm は なんmm ですか。', ['1cm = 10mm', cm + 'cm = ' + (cm * 10) + 'mm'], num(cm * 10, 'mm'));
    if (kind === 1) return P((cm * 10 + mm) + 'mm は なんcmなんmm ですか。', ['10mmで 1cm', (cm * 10 + mm) + 'mm = ' + cm + 'cm' + mm + 'mm'], pair(cm, mm, 'cm', 'mm'));
    return P(cm + 'cm' + mm + 'mm は なんmm ですか。', [cm + 'cm = ' + (cm * 10) + 'mm', (cm * 10) + '+' + mm + '=' + (cm * 10 + mm)], num(cm * 10 + mm, 'mm'));
  };
  GEN.monosashi = function (r) {
    var cm = ri(r, 1, gd(9, 12, 12)), mm = gd(ch(r, [0, 5]), ri(r, 0, 9), ri(r, 0, 9)), L = cm * 10 + mm;
    var txt = 'ものさしで はかりました。この 線の 長さは なんcmなんmm ですか。';
    var q = qpic(txt, rulerSVG(L));
    q.s = ['大きい めもり ' + cm + 'つで ' + cm + 'cm' + (mm ? '、小さい めもり ' + mm + 'つで ' + mm + 'mm' : ''), 'こたえ ' + cm + 'cm' + (mm ? mm + 'mm' : '')];
    q.ans = pair(cm, mm, 'cm', 'mm');
    return q;
  };

  // --- たし算と ひき算 ---
  GEN.awasete = function (r) {
    var p = ch(r, PAIRS), cap = gd(99, 999, 999), a = ri(r, 12, gd(58, 190, 480)), b = ri(r, 12, gd(41, 130, 380));
    if (a + b > cap) b = ri(r, 5, gd(30, 100, 200));
    if (a + b > cap) b = 5;
    return P(p[0] + 'が ' + a + p[2] + '、' + p[1] + 'が ' + b + p[2] + ' ' + p[3] + '。あわせて なん' + p[2] + ' ' + p[4] + '。', [a + '+' + b + '=' + (a + b)], num(a + b, p[2]));
  };
  GEN.fueru = function (r) {
    var cap = gd(99, 999, 999), a = ri(r, 15, gd(60, 200, 500)), b = ri(r, 5, gd(35, 120, 350));
    if (a + b > cap) b = ri(r, 5, gd(20, 90, 200));
    if (a + b > cap) b = 5;
    var v = ch(r, [
      ['バスに ' + a + '人 のって います。つぎの バスていで ' + b + '人 のって きました。ぜんぶで なん人に なりましたか。', '人'],
      ['花だんに チューリップが ' + a + '本 さいて います。きょう あたらしく ' + b + '本 さきました。ぜんぶで なん本に なりましたか。', '本'],
      ['シールを ' + a + 'まい もって います。お母さんから ' + b + 'まい もらいました。ぜんぶで なんまいに なりましたか。', 'まい'],
      ['ちゅう車場に 車が ' + a + 'だい とまって います。あとから ' + b + 'だい 来ました。ぜんぶで なんだいに なりましたか。', 'だい'],
      ['はこに ボールが ' + a + 'こ 入って います。' + b + 'こ 入れました。ぜんぶで なんこに なりましたか。', 'こ']]);
    return P(v[0], [a + '+' + b + '=' + (a + b)], num(a + b, v[1]));
  };
  GEN.nokori = function (r) {
    var th = ch(r, THINGS), a = ri(r, 30, gd(90, 300, 900)), b = ri(r, 12, gd(45, 150, 480));
    if (b >= a) b = ri(r, 5, a - 5);
    if (r() < 0.7 && a % 10 >= b % 10 && a % 10 !== 9) { var lo = (b % 10) + 1 + ri(r, 0, 9 - (b % 10) - 1); b = Math.min(a - 3, Math.floor(b / 10) * 10 + lo); if (b < 5) b = 5; }
    var verb = ch(r, ['つかいました', 'くばりました', th[1] === 'こ' ? '食べました' : 'つかいました']);
    return P(th[0] + 'が ' + a + th[1] + ' あります。' + b + th[1] + ' ' + verb + '。のこりは なん' + th[1] + 'ですか。', [a + '-' + b + '=' + (a - b)], num(a - b, th[1]));
  };
  GEN.chigai = function (r) {
    var p = ch(r, PAIRS), a = ri(r, 15, gd(70, 240, 600)), dd = ri(r, 3, gd(30, 90, 240)), b = a + (r() < 0.5 ? 1 : -1) * dd;
    if (b < 5) b = a + dd;
    var big = a > b ? p[0] : p[1], d = Math.abs(a - b);
    return P(p[0] + 'が ' + a + p[2] + '、' + p[1] + 'が ' + b + p[2] + ' ' + p[3] + '。どちらが なん' + p[2] + ' 多いですか。', [Math.max(a, b) + '-' + Math.min(a, b) + '=' + d], pk([p[0], p[1]], big, d, p[2]));
  };
  GEN.hajime = function (r) {
    var th = ch(r, THINGS), b = ri(r, 8, gd(30, 90, 240)), c = ri(r, 12, gd(50, 180, 500));
    if (r() < 0.55) return P(th[0] + 'が いくつか ありました。' + b + th[1] + ' ' + (th[1] === 'こ' ? '食べたら' : 'つかったら') + '、のこりが ' + c + th[1] + 'に なりました。はじめに ' + th[0] + 'は なん' + th[1] + ' ありましたか。', [c + '+' + b + '=' + (c + b)], num(c + b, th[1]));
    var tot = c + b;
    return P(th[0] + 'を いくつか もって いました。' + b + th[1] + ' もらったら、ぜんぶで ' + tot + th[1] + 'に なりました。はじめに なん' + th[1] + ' もって いましたか。', [tot + '-' + b + '=' + c], num(c, th[1]));
  };
  GEN.ikutsu_tsukatta = function (r) {
    var th = ch(r, THINGS), a = ri(r, 30, gd(80, 260, 700)), c = ri(r, 8, a - 8);
    if (r() < 0.55) return P(th[0] + 'が ' + a + th[1] + ' ありました。なん' + th[1] + 'か つかったら、のこりが ' + c + th[1] + 'に なりました。なん' + th[1] + ' つかいましたか。', [a + '-' + c + '=' + (a - c)], num(a - c, th[1]));
    var d = ri(r, 5, gd(30, 90, 240));
    return P(th[0] + 'を ' + a + th[1] + ' もって いました。なん' + th[1] + 'か もらったら、ぜんぶで ' + (a + d) + th[1] + 'に なりました。なん' + th[1] + ' もらいましたか。', [(a + d) + '-' + a + '=' + d], num(d, th[1]));
  };
  GEN.mittsu = function (r) {
    var cap = gd(99, 999, 999), a = ri(r, 10, gd(40, 120, 300)), b = ri(r, 5, gd(25, 90, 250)), c = ri(r, 3, gd(20, 80, 200));
    if (a + b + c > cap) { a = ri(r, 10, gd(30, 90, 200)); b = ri(r, 5, gd(20, 60, 150)); c = ri(r, 3, gd(15, 50, 120)); }
    var v = ch(r, [
      ['バスに ' + a + '人 のって いました。つぎの バスていで ' + b + '人、その つぎの バスていで ' + c + '人 のって きました。ぜんぶで なん人に なりましたか。', '人'],
      ['あめを ' + a + 'こ、チョコを ' + b + 'こ、ガムを ' + c + 'こ 買いました。ぜんぶで なんこ 買いましたか。', 'こ'],
      ['赤い 色紙が ' + a + 'まい、青い 色紙が ' + b + 'まい、黄色い 色紙が ' + c + 'まい あります。色紙は ぜんぶで なんまい ありますか。', 'まい']]);
    return P(v[0], [a + '+' + b + '=' + (a + b), (a + b) + '+' + c + '=' + (a + b + c)], num(a + b + c, v[1]));
  };
  GEN.kago = function (r) {
    var th = ch(r, [['みかん', 'かご'], ['りんご', 'はこ'], ['あめ', 'ふくろ'], ['いちご', 'パック'], ['クッキー', 'はこ'], ['たまご', 'パック']]);
    var k = ri(r, 2, gd(3, 4, 5)), per = ri(r, 4, 9), bara = ri(r, 1, gd(6, 9, 9)), each = r() < gd(0.4, 0.6, 0.75) ? 2 : 1, ppl = ri(r, 3, gd(6, 8, 9));
    var tot = k * per + bara, eat = each * ppl; if (eat >= tot) { ppl = 3; eat = each * ppl; }
    var s = [new Array(k + 1).join(per + '+').slice(0, -1) + '+' + bara + '=' + tot];
    if (each === 2) s.push(new Array(ppl + 1).join('2+').slice(0, -1) + '=' + eat);
    s.push(tot + '-' + eat + '=' + (tot - eat));
    return P(th[0] + 'を ' + k + th[1] + 'と ' + bara + 'こ 買いました。1' + th[1] + 'には ' + per + 'こ 入って いました。家に かえってから 家ぞく ' + ppl + '人が 一人 ' + each + 'こずつ 食べました。' + th[0] + 'は なんこ のこって いますか。', s, num(tot - eat, 'こ'));
  };
  GEN.sorezore = function (r) {
    var th = ch(r, THINGS), tot = ri(r, 35, gd(78, 240, 600)), per = ri(r, 5, gd(9, 40, 90));
    if (tot - 2 * per < 5) per = Math.max(5, Math.floor((tot - 5) / 2));
    var when = ch(r, [['あさと ひるに', 'つかいました'], [NM(r) + 'と ' + NM(r) + 'が', th[1] === 'こ' ? '食べました' : 'つかいました'], ['1日目と 2日目に', 'つかいました']]);
    return P(th[0] + 'が ' + tot + th[1] + ' ありました。' + when[0] + ' それぞれ ' + per + th[1] + 'ずつ ' + when[1] + '。' + th[0] + 'は あと なん' + th[1] + ' のこって いますか。', [tot + '-' + per + '=' + (tot - per), (tot - per) + '-' + per + '=' + (tot - 2 * per)], num(tot - 2 * per, th[1]));
  };
  GEN.dochira = function (r) {
    var p = ch(r, PAIRS), tot = step5(r, 60, gd(160, 400, 900)), known = step5(r, 15, tot - 20); if (tot - known === known) known += 5;
    var other = tot - known, big = other > known ? p[1] : p[0], d = Math.abs(other - known);
    return P(p[0] + 'と ' + p[1] + 'が あわせて ' + tot + p[2] + ' ' + p[3] + '。その うち、' + p[0] + 'は ' + known + p[2] + 'です。' + p[0] + 'と ' + p[1] + 'では、どちらが どれだけ 多いですか。', [tot + '-' + known + '=' + other, Math.max(other, known) + '-' + Math.min(other, known) + '=' + d], pk([p[0], p[1]], big, d, p[2]));
  };

  // --- 図を つかって ---
  GEN.ookii_hou = function (r) { var p = ch(r, PAIRS), d = ri(r, 3, gd(12, 40, 120)), b = ri(r, 8, gd(40, 200, 600)); return P(p[0] + 'は ' + p[1] + 'より ' + d + p[2] + ' 多いです。' + p[1] + 'は ' + b + p[2] + ' ' + p[3] + '。' + p[0] + 'は なん' + p[2] + ' ' + p[4] + '。', [b + '+' + d + '=' + (b + d)], num(b + d, p[2])); };
  GEN.chiisai_hou = function (r) {
    var p = ch(r, PAIRS), d = ri(r, 3, gd(12, 40, 120)), a = ri(r, d + 5, gd(45, 200, 600));
    if (r() < 0.5) return P(p[0] + 'は ' + p[1] + 'より ' + d + p[2] + ' 多いです。' + p[0] + 'は ' + a + p[2] + ' ' + p[3] + '。' + p[1] + 'は なん' + p[2] + ' ' + p[4] + '。', [a + '-' + d + '=' + (a - d)], num(a - d, p[2]));
    return P(p[1] + 'は ' + p[0] + 'より ' + d + p[2] + ' 少ないです。' + p[0] + 'は ' + a + p[2] + ' ' + p[3] + '。' + p[1] + 'は なん' + p[2] + ' ' + p[4] + '。', [a + '-' + d + '=' + (a - d)], num(a - d, p[2]));
  };
  GEN.toshi = function (r) { var x = ri(r, 5, 9), d = ri(r, 3, gd(9, 20, 40)), who = ch(r, gd(['姉', '兄', 'いとこ'], ['姉', '兄', 'いとこ', 'おじさん', 'おばさん'], ['おじさん', 'おばさん', 'お父さん', 'お母さん'])); return P('きょ年、わたしは ' + x + 'さいでした。' + who + 'は、わたしより ' + d + 'さい とし上です。' + who + 'は、今 なんさいですか。', [x + '+1=' + (x + 1), (x + 1) + '+' + d + '=' + (x + 1 + d)], num(x + 1 + d, 'さい')); };

  // --- ならび方・数え方 ---
  GEN.nanbanme = function (r) { var n = NM(r), k = ri(r, 3, gd(12, 30, 60)), b = ri(r, 2, gd(9, 25, 60)); return P('子どもが いちれつに ならんで います。' + n + 'は まえから ' + k + 'ばんめで、' + n + 'の うしろには ' + b + '人 います。みんなで なん人 ならんで いますか。', [k + '+' + b + '=' + (k + b)], num(k + b, '人')); };
  GEN.ryougawa = function (r) { var n = NM(r), k = ri(r, 3, gd(12, 30, 60)), j = ri(r, 3, gd(12, 30, 60)); return P(n + 'は いちれつに ならんで います。' + n + 'は まえから ' + k + 'ばんめ、うしろから ' + j + 'ばんめです。ぜんぶで なん人 ならんで いますか。', [k + '+' + j + '=' + (k + j), (k + j) + '-1=' + (k + j - 1)], num(k + j - 1, '人')); };
  GEN.mae_ushiro = function (r) { var n = NM(r), f = ri(r, 2, gd(10, 30, 60)), b = ri(r, 2, gd(9, 25, 60)), place = ch(r, ['バスてい', 'きゅうしょくの れつ', 'すべりだいの れつ', 'すいどうの まえ']); return P(n + 'は、' + place + 'に ならんで います。' + n + 'の まえには ' + f + '人、うしろには ' + b + '人 います。ならんで いる 人は、ぜんぶで なん人ですか。', [f + '+' + b + '+1=' + (f + b + 1)], num(f + b + 1, '人')); };
  GEN.aida = function (r) { var N = ri(r, 15, gd(46, 120, 300)), w = ch(r, [['2年生', '1年生'], ['女の子', '男の子'], ['子ども', 'おとな'], ['1年生', '2年生']]); return P(N + '人の ' + w[0] + 'が いちれつに ならんで います。その あいだに ' + w[1] + 'が 1人ずつ 入ると、ぜんぶで なん人に なりますか。', [N + '-1=' + (N - 1), N + '+' + (N - 1) + '=' + (2 * N - 1)], num(2 * N - 1, '人')); };
  GEN.wa = function (r) { var N = ri(r, 12, gd(45, 120, 300)), w = ch(r, ['3年生', '先生', 'おとな', '1年生']); return P(N + '人の 子どもが わに なって すわって います。その あいだに ' + w + 'が 1人ずつ すわると、みんなで なん人に なりますか。', ['あいだも ' + N, N + '+' + N + '=' + (2 * N)], num(2 * N, '人')); };

  // --- 長さ ---
  GEN.nagasa_tashi = function (r) {
    var t = ch(r, TAPES), A = ri(r, 12, gd(44, 55, 65)), a = ri(r, 3, 9), B = ri(r, 5, gd(9, 30, 40));
    if (A + B > 95) B = ri(r, 5, Math.max(5, 95 - A));
    var b = H.lv() >= 1 ? ri(r, 10 - a, 9) : (r() < 0.25 ? ri(r, 1, 9 - a) : ri(r, 10 - a, 9));
    var mm = a + b, cm = A + B + (mm >= 10 ? 1 : 0), rm = mm >= 10 ? mm - 10 : mm;
    var s = [A + 'cm' + a + 'mm+' + B + 'cm' + b + 'mm']; if (mm >= 10) s.push(mm + 'mm=1cm' + rm + 'mm');
    return P(A + 'cm' + a + 'mmの ' + t[2] + 'と ' + B + 'cm' + b + 'mmの ' + t[2] + 'が あります。2本の ' + t[2] + 'を あわせると、長さは どれだけに なりますか。', s, pair(cm, rm, 'cm', 'mm'));
  };
  GEN.nagasa_hiki = function (r) {
    var mono = ch(r, ['毛糸', 'リボン', 'ひも', 'かみテープ', 'テープ']), C = ri(r, 13, gd(60, 90, 95)), m = ri(r, 2, 9);
    var c = ri(r, 4, Math.min(gd(9, 40, 60), C - 3));
    var mm = H.lv() >= 1 ? (m < 9 ? ri(r, m + 1, 9) : ri(r, 1, 9)) : (r() < 0.3 ? m : ri(r, 1, m));
    var cm2 = C - c, mm2 = m - mm; if (mm2 < 0) { cm2 -= 1; mm2 += 10; }
    var s = [C + 'cm' + m + 'mm-' + c + 'cm' + mm + 'mm']; if (m < mm) s.push('1cm=10mm を くり下げる');
    return P(C + 'cm' + m + 'mmの ' + mono + 'が あります。この ' + mono + 'から、' + c + 'cm' + mm + 'mmの 長さを 切りとりました。のこりの ' + mono + 'の 長さは どれだけですか。', s, pair(cm2, mm2, 'cm', 'mm'));
  };
  GEN.nagasa_chigai = function (r) { var t = ch(r, TAPES), a = ri(r, 12, gd(40, 120, 400)), dd = ri(r, 3, gd(15, 60, 200)), b = a + (r() < 0.5 ? 1 : -1) * dd; if (b < 3) b = a + dd; var big = a > b ? t[0] : t[1], d = Math.abs(a - b); return P(t[0] + ' ' + t[2] + 'は ' + a + 'cm、' + t[1] + ' ' + t[2] + 'は ' + b + 'cm です。どちらが なんcm 長いですか。', [Math.max(a, b) + '-' + Math.min(a, b) + '=' + d], pk([t[0] + ' ' + t[2], t[1] + ' ' + t[2]], big + ' ' + t[2], d, 'cm', '長い')); };
  GEN.m_cm_tashi = function (r) {
    var A = ri(r, 1, gd(3, 6, 9)), a = step5(r, 10, 95), b = H.lv() >= 1 ? step5(r, Math.max(15, 100 - a), 95) : step5(r, 15, 95);
    var cm = a + b, M = A + (cm >= 100 ? 1 : 0), rc = cm >= 100 ? cm - 100 : cm;
    var s = [A + 'm' + a + 'cm+' + b + 'cm']; if (cm >= 100) s.push(cm + 'cm=1m' + rc + 'cm');
    return P(A + 'm' + a + 'cmの ひもと ' + b + 'cmの ひもを つなぎました。あわせて なんm なんcm ですか。', s, pair(M, rc, 'm', 'cm'));
  };
  GEN.m_cm_hiki = function (r) {
    var A = ri(r, 2, gd(3, 6, 9)), a = step5(r, 10, 90), b = H.lv() >= 1 ? step5(r, a + 5, 95) : step5(r, 15, 95);
    var M = A, rc = a - b; if (rc < 0) { M -= 1; rc += 100; }
    var s = [A + 'm' + a + 'cm-' + b + 'cm']; if (a < b) s.push('1m=100cm を くり下げる');
    return P(A + 'm' + a + 'cmの ロープから ' + b + 'cm 切りとりました。のこりは なんm なんcm ですか。', s, pair(M, rc, 'm', 'cm'));
  };

  // --- かさ ---
  GEN.kasa_tashi = function (r) {
    var A = ri(r, 1, gd(3, 5, 8)), a = ri(r, 1, 9), B = ri(r, 1, gd(2, 4, 6)), b = H.lv() >= 1 ? ri(r, 10 - a, 9) : ri(r, 1, 9);
    var dl = a + b, L = A + B + (dl >= 10 ? 1 : 0), rd = dl >= 10 ? dl - 10 : dl;
    var s = [A + 'L' + a + 'dL+' + B + 'L' + b + 'dL']; if (dl >= 10) s.push(dl + 'dL=1L' + rd + 'dL');
    return P(ch(r, ['ジュース', '水', '牛にゅう']) + 'が ' + A + 'L' + a + 'dL と ' + B + 'L' + b + 'dL あります。あわせて なんL なんdL ですか。', s, pair(L, rd, 'L', 'dL'));
  };
  GEN.kasa_hiki = function (r) {
    var A = ri(r, H.lv() >= 1 ? 3 : 2, gd(4, 6, 9)), a = ri(r, 1, 9), B = ri(r, 1, Math.max(1, A - (H.lv() >= 1 ? 2 : 1)));
    var canBorrow = A - B >= 2, b = (canBorrow && (H.lv() >= 1 || r() < 0.5)) ? (a < 9 ? ri(r, a + 1, 9) : ri(r, 1, 9)) : ri(r, 1, a);
    var L = A - B, rd = a - b; if (rd < 0) { L -= 1; rd += 10; }
    var s = [A + 'L' + a + 'dL-' + B + 'L' + b + 'dL']; if (a < b) s.push('1L=10dL を くり下げる');
    return P(ch(r, ['水', 'ジュース', 'お茶']) + 'が ' + A + 'L' + a + 'dL あります。' + B + 'L' + b + 'dL つかいました。のこりは なんL なんdL ですか。', s, pair(L, rd, 'L', 'dL'));
  };

  // --- 時こくと 時間 ---
  GEN.jikoku_ato = function (r) {
    var h = ri(r, 7, 10), m = ch(r, gd([0, 10, 15, 20, 30, 40, 45, 50], [20, 25, 30, 35, 40, 45, 50], [25, 30, 35, 40, 45, 50, 55]));
    var d = ch(r, gd([10, 15, 20, 25, 30, 35, 40, 45, 50], [25, 30, 35, 40, 45, 50, 55], [45, 50, 55, 70, 80, 90]));
    var tot = m + d, H = h + Math.floor(tot / 60), M = tot % 60;
    var s = [tm(h, m) + 'の ' + d + '分後']; if (tot >= 60) s.push(tot + '分=' + Math.floor(tot / 60) + '時間' + M + '分');
    var v = ch(r, [tm(h, m) + 'に 家を 出て、' + d + '分 あるきました。ついた 時こくは なん時 なん分ですか。', tm(h, m) + 'から ' + d + '分 べんきょうしました。おわった 時こくは なん時 なん分ですか。', tm(h, m) + 'に こうえんに つきました。' + d + '分 あそんで 帰ります。帰る 時こくは なん時 なん分ですか。']);
    return P(v, s, pair(H, M, '時', '分'));
  };
  GEN.jikoku_mae = function (r) {
    var h = ri(r, 8, 11), m = ch(r, gd([0, 5, 10, 15, 20, 30, 40, 50], [0, 5, 10, 15, 20, 25, 30], [0, 5, 10, 15, 20, 25, 30]));
    var d = ch(r, gd([10, 15, 20, 25, 30, 35, 40, 45], [30, 35, 40, 45, 50, 55], [50, 55, 70, 80, 90]));
    var total = h * 60 + m - d, H = Math.floor(total / 60), M = total % 60;
    var s = [tm(h, m) + 'の ' + d + '分前']; if (m < d) s.push('1時間=60分 を もどす');
    return P(tm(h, m) + 'に 学校に つきました。家を 出たのは その ' + d + '分前です。家を 出た 時こくは なん時 なん分ですか。', s, pair(H, M, '時', '分'));
  };
  GEN.jikan = function (r) {
    if (r() < 0.35) { var h1 = ri(r, 1, 5), h2 = Math.min(12, h1 + ri(r, 1, gd(4, 6, 7))); if (h2 <= h1) h2 = h1 + 1; return P(h1 + '時から ' + h2 + '時まで こうえんで あそびました。なん時間 あそびましたか。', [h2 + '-' + h1 + '=' + (h2 - h1)], num(h2 - h1, '時間')); }
    var h = ri(r, 7, 10), m = ch(r, [0, 10, 15, 20, 30, 40, 45, 50]);
    var d = ch(r, gd([15, 20, 25, 30, 35, 40, 45, 50], [35, 40, 45, 50, 55], [50, 55, 70, 80, 90]));
    var tot = m + d, H = h + Math.floor(tot / 60), M = tot % 60;
    return P(tm(h, m) + 'から ' + tm(H, M) + 'まで べんきょうしました。なん分 べんきょうしましたか。', [tm(h, m) + '→' + tm(H, M) + ' は ' + d + '分'], num(d, '分'));
  };

  // --- かけ算 ---
  GEN.kakezan = function (r) {
    var a = ri(r, 2, gd(9, 9, 12)), n = ri(r, 2, gd(9, 12, 12));
    var v = ch(r, [
      ['1はこに ケーキが ' + a + 'こずつ 入って います。' + n + 'はこでは ケーキは ぜんぶで なんこですか。', 'こ'],
      ['1ふくろに あめが ' + a + 'こずつ 入って います。' + n + 'ふくろでは あめは ぜんぶで なんこですか。', 'こ'],
      ['1さらに いちごを ' + a + 'こずつ のせます。' + n + 'さらでは いちごは ぜんぶで なんこ いりますか。', 'こ'],
      ['1人に 色紙を ' + a + 'まいずつ くばります。' + n + '人に くばると、色紙は ぜんぶで なんまい いりますか。', 'まい'],
      ['えんぴつを ' + a + '本ずつ ' + n + '人に くばります。えんぴつは ぜんぶで なん本 いりますか。', '本']]);
    return P(v[0], [a + '×' + n + '=' + (a * n)], num(a * n, v[1]));
  };
  GEN.bai = function (r) {
    var a = ri(r, 2, gd(9, 12, 20)), n = ri(r, 2, gd(9, 12, 12));
    if (r() < 0.5) return P('赤い テープの 長さは ' + a + 'cmです。青い テープは 赤い テープの ' + n + 'ばいの 長さです。青い テープは なんcmですか。', [a + '×' + n + '=' + (a * n)], num(a * n, 'cm'));
    var nm = NM(r); return P(nm + 'は シールを ' + a + 'まい もって います。お兄さんは ' + nm + 'の ' + n + 'ばい もって います。お兄さんは なんまい もって いますか。', [a + '×' + n + '=' + (a * n)], num(a * n, 'まい'));
  };
  GEN.kakezan_tashi = function (r) {
    var a = ri(r, 2, 9), n = ri(r, 2, gd(6, 9, 12)), c = ri(r, 2, gd(9, 40, 90)), th = ch(r, [['あめ', 'ふくろ'], ['クッキー', 'はこ'], ['いちご', 'パック'], ['ドーナツ', 'はこ']]);
    if (r() < 0.5) return P(a + 'こ入りの ' + th[0] + 'を ' + n + th[1] + ' 買いました。それとは べつに ' + c + 'こ もらいました。' + th[0] + 'は ぜんぶで なんこ ありますか。', [a + '×' + n + '=' + (a * n), (a * n) + '+' + c + '=' + (a * n + c)], num(a * n + c, 'こ'));
    if (c >= a * n) c = ri(r, 1, a * n - 1);
    return P(a + 'こ入りの ' + th[0] + 'を ' + n + th[1] + ' 買いました。' + c + 'こ 食べました。' + th[0] + 'は なんこ のこって いますか。', [a + '×' + n + '=' + (a * n), (a * n) + '-' + c + '=' + (a * n - c)], num(a * n - c, 'こ'));
  };

  // --- お金と 数 ---
  GEN.okane = function (r) {
    var p = ch(r, gd([50, 100, 100, 500], [100, 500, 500, 1000], [500, 1000, 1000]));
    var q = p <= 100 ? ri(r, 12, p - 12) : (H.lv() >= 2 ? ri(r, 105, p - 5) : 10 * ri(r, 11, Math.floor((p - 50) / 10)));
    var th = ch(r, ['えんぴつ', 'けしゴム', 'ノート', 'あめ', 'ジュース', 'シール']);
    return P(p + '円で ' + q + '円の ' + th + 'を 買いました。おつりは なん円ですか。', [p + '-' + q + '=' + (p - q)], num(p - q, '円'));
  };
  GEN.hyaku = function (r) {
    var k = H.lv() >= 2 ? ri(r, 1, 9) : 0, a = ri(r, 1, 9), b = ri(r, 1, 9), c = H.lv() >= 1 ? ri(r, 1, 9) : (r() < 0.5 ? 0 : ri(r, 1, 9));
    var t = k * 1000 + a * 100 + b * 10 + c;
    var txt = (k ? '1000円さつが ' + k + 'まい、' : '') + '100円玉が ' + a + 'こ、10円玉が ' + b + 'こ' + (c ? '、1円玉が ' + c + 'こ' : '') + ' あります。ぜんぶで なん円ですか。';
    return P(txt, [(k ? (k * 1000) + '+' : '') + (a * 100) + '+' + (b * 10) + (c ? '+' + c : '') + '=' + t], num(t, '円'));
  };
  GEN.hanbun = function (r) { var th = ch(r, [['クッキー', 'こ', '食べました', '食べた'], ['色紙', 'まい', 'つかいました', 'つかった'], ['おはじき', 'こ', '妹に あげました', 'あげた'], ['シール', 'まい', 'はりました', 'はった']]), a = 2 * ri(r, 3, gd(15, 45, 250)); return P(th[0] + 'が ' + a + th[1] + ' あります。その 半分を ' + th[2] + '。' + th[3] + ' ' + th[0] + 'は なん' + th[1] + 'ですか。', [(a / 2) + '+' + (a / 2) + '=' + a, '半分は ' + (a / 2)], num(a / 2, th[1])); };

  // --- ちょうせん（はってん） ---
  GEN.wasa = function (r) {
    var p = ch(r, PAIRS), d = ch(r, gd([2, 4, 6, 8, 10], [4, 6, 8, 10, 12, 16, 20], [10, 14, 20, 24, 30, 40])), small = ri(r, 8, gd(30, 90, 240)), big = small + d, tot = small + big, askBig = r() < 0.5;
    var s = [tot + '-' + d + '=' + (small * 2), (small * 2) + 'の 半分 → ' + small];
    if (askBig) s.push(small + '+' + d + '=' + big);
    return P(p[0] + 'と ' + p[1] + 'が あわせて ' + tot + p[2] + ' ' + p[3] + '。' + p[0] + 'は ' + p[1] + 'より ' + d + p[2] + ' 多いです。' + (askBig ? p[0] : p[1]) + 'は なん' + p[2] + ' ' + p[4] + '。',
      s, num(askBig ? big : small, p[2]));
  };
  GEN.kasane = function (r) {
    var t = ch(r, TAPES), len = ch(r, gd([10, 12, 15, 18, 20], [15, 18, 20, 24, 25, 30], [20, 25, 30, 35, 40])), n = ch(r, gd([2, 3], [3, 4], [4, 5])), ov = ch(r, gd([2, 3, 4, 5], [3, 4, 5, 6], [4, 5, 6, 8]));
    var tot = len * n, joins = n - 1, lost = ov * joins, s = [new Array(n + 1).join(len + '+').slice(0, -1) + '=' + tot];
    if (joins > 1) s.push(ov + '×' + joins + '=' + lost);
    s.push(tot + '-' + lost + '=' + (tot - lost));
    return P(len + 'cmの ' + t[2] + 'を ' + n + '本 つなぎます。つなぎめは ' + ov + 'cmずつ かさねます。ぜんぶの 長さは なんcmに なりますか。', s, num(tot - lost, 'cm'));
  };
  GEN.wakeru = function (r) {
    var th = ch(r, THINGS), per = ri(r, 2, gd(9, 12, 12)), ppl = ri(r, 2, gd(9, 9, 12)), tot = per * ppl;
    return P(th[0] + 'が ' + tot + th[1] + ' あります。' + ppl + '人で 同じ 数ずつ 分けると、一人 なん' + th[1] + 'に なりますか。',
      ['□×' + ppl + '=' + tot, per + '×' + ppl + '=' + tot + ' だから □は ' + per], num(per, th[1]));
  };
  GEN.nanbanme_gyaku = function (r) {
    var n = ri(r, 12, gd(32, 80, 200)), pos = ri(r, 3, n - 3), back = n - pos + 1;
    var v = ch(r, [[n + '人が いちれつに ならんで います。まえから ' + pos + 'ばんめの 人は、うしろから なんばんめですか。', 'ばんめ'],
      [n + 'この いすが よこ 一れつに ならんで います。左から ' + pos + 'ばんめの いすは、右から なんばんめですか。', 'ばんめ']]);
    return P(v[0], [n + '-' + pos + '=' + (n - pos), (n - pos) + '+1=' + back], num(back, v[1]));
  };
  GEN.jikan_h = function (r) {
    var h = ri(r, 8, gd(10, 9, 8)), m = ch(r, [0, 10, 15, 20, 30]), st = ch(r, gd([30, 40, 45], [40, 45, 50, 55], [50, 55, 60, 70])), rest = ch(r, gd([5, 10, 15], [10, 15, 20], [15, 20, 25]));
    var use = st + rest + st, tot = m + use, H = h + Math.floor(tot / 60), M = tot % 60;
    var s = [st + '+' + rest + '+' + st + '=' + use + '分'];
    if (use >= 60) s.push(use + '分＝' + Math.floor(use / 60) + '時間' + (use % 60) + '分');
    s.push(tm(h, m) + 'から ' + use + '分 すすめて ' + tm(H, M));
    return P(tm(h, m) + 'から ' + st + '分 べんきょうして、' + rest + '分 休んで、また ' + st + '分 べんきょうしました。おわった 時こくは なん時 なん分ですか。', s, pair(H, M, '時', '分'));
  };
  GEN.kake_gyaku = function (r) {
    var b = ch(r, [['はこ', 'こ'], ['ふくろ', 'こ'], ['さら', 'こ'], ['かご', 'こ'], ['たば', 'まい']]), per = ri(r, 2, gd(9, 12, 12)), n = ri(r, 2, gd(9, 9, 12)), tot = per * n;
    var head = b[0] === 'たば' ? '色紙を 同じ 数ずつ ' + n + 'たばに すると、ぜんぶで ' + tot + 'まいでした。1たばは なんまいですか。'
      : th_pack(b, n, tot);
    return P(head, ['□×' + n + '=' + tot, per + '×' + n + '=' + tot + ' だから □は ' + per], num(per, b[1]));
  };
  function th_pack(b, n, tot) { return 'あめを 同じ 数ずつ ' + n + b[0] + 'に 入れると、ぜんぶで ' + tot + b[1] + 'に なりました。1' + b[0] + 'には なん' + b[1] + ' 入って いますか。'; }

  LESSONS.wasa = { title: 'あわせて と ちがい から もとめる', why: '2つの 数の「あわせた 数」と「ちがい」が わかって いる もんだいです。あわせた 数から ちがいを ひくと、少ない ほうが 2つ分に なります。その 半分が 少ない ほう。多い ほうは それに ちがいを たします。テープ図を 2本 かくと 見えます。', ex: ['あわせて 44、ちがい 6 → <em>44-6=38</em>', '38の 半分 → <em>19</em>（少ない ほう）', '多い ほうは <em>19+6=25</em>'], ng: 'あわせた 数を そのまま 半分に して <b>22</b> と しない。先に ちがいを ひく。', try: { gen: true } };
  LESSONS.kasane = { title: 'かさねて つなぐ 長さ', why: 'つないだ 長さは「ぜんぶの 長さ − かさねた 分」。つなぎめの 数は 本数より 1 少ない（3本なら つなぎめ 2つ）。まず ぜんぶを たして、かさねた 分を ひきます。', ex: ['15cm 3本 → <em>15+15+15=45</em>', 'つなぎめは 2つ → <em>2×2=4</em>', '<em>45-4=41cm</em>'], ng: 'かさねた 分を 1回だけ ひかない。つなぎめの 数を かぞえる。', try: { gen: true } };
  LESSONS.wakeru = { title: '同じ 数ずつ 分ける', why: '「同じ 数ずつ 分ける」は かけ算の ぎゃく。□×（人数）＝ぜんぶの 数 に なる □を 九九から さがします。3年の わり算に つながる かんがえ方です。', ex: ['24こを 4人で → <em>□×4=24</em>', '九九で <em>6×4=24</em>', 'こたえ <em>6こ</em>'], ng: '<b>24-4</b> と ひかない。九九の 中から さがす。', try: { gen: true } };
  LESSONS.nanbanme_gyaku = { title: 'うしろから なんばんめ', why: 'まえから ○ばんめの 人の うしろには（ぜんぶ−○）人 います。その 人 自身も 数えるので +1。「ぜんぶ−まえから＋1」に なります。○を かいて たしかめられます。', ex: ['20人で まえから 7ばんめ → <em>20-7=13</em>', '自分を 入れて <em>13+1=14</em>', 'こたえ <em>14ばんめ</em>'], ng: '<b>20-7=13</b> を こたえに しない。自分の 1人を わすれない。', try: { gen: true } };
  LESSONS.jikan_h = { title: '休みを はさんだ 時こく', why: 'かかった 時間を ぜんぶ たしてから、はじめの 時こくを すすめます。分を たして 60を こえたら 1時間に くり上げ。2回に 分けて すすめても かまいません。', ex: ['40＋10＋40 → <em>90分</em>', '90分＝<em>1時間30分</em>', '9時20分＋1時間30分 → <em>10時50分</em>'], ng: '休みの 時間を たし忘れない。<b>9時90分</b> と 書かない。', try: { gen: true } };
  LESSONS.kake_gyaku = { title: '1つ分を もとめる', why: 'ぜんぶの 数と いくつ分が わかって いて、1つ分を きいて います。□×（いくつ分）＝ぜんぶ の □を 九九で さがします。', ex: ['6はこで 42こ → <em>□×6=42</em>', '九九で <em>7×6=42</em>', 'こたえ <em>7こ</em>'], ng: '<b>42-6</b> と しない。かけ算の しきに して さがす。', try: { gen: true } };
  var SCHOOL = [
    { term: '1学期', ids: ['narabi', 'tashihiki', 'nagasa', 'okane'] },
    { term: '2学期', ids: ['kasa', 'toki', 'kakezan'] },
    { term: '3学期', ids: ['zu'] },
    { term: 'いつでも', ids: ['chosen'] }
  ];
  var HINTS = {
    awasete: '2つの数を合わせる', fueru: 'はじめの数に増えた分を足す', nokori: '使った分を引いた残り', chigai: '2つの数が両方わかっていて、どちらがいくつ多いか',
    mittsu: '3つの数を足す', hajime: 'はじめの数を求める（逆思考）', ikutsu_tsukatta: '使った数・もらった数を求める（逆思考）',
    kago: '○かごと△こ買った。1かご□こ入り。家族が1人◇こずつ食べた残り', sorezore: '朝と昼にそれぞれ○こずつ（2回引く）',
    dochira: '合わせて○、そのうちAは△。AとBでどちらがどれだけ多いか（引き算2回）',
    ookii_hou: 'AはBより○多い。Bがわかっていて Aを求める', chiisai_hou: 'AはBより○多い。Aがわかっていて Bを求める', toshi: '去年○さいだった。△さい上の人は今何さい',
    nanbanme: '前から○番目で、後ろに△人。みんなで何人', ryougawa: '前から○番目・後ろから△番目。全部で何人', mae_ushiro: '前に○人・後ろに△人いる。全部で何人（自分を足す）',
    aida: '一列に並んだ人の間に1人ずつ入る（人数−1）', wa: '輪（円）になった人の間に1人ずつ入る（人数と同じ）',
    nagasa_tashi: 'cmとmmの足し算', nagasa_hiki: 'cmとmmの引き算', nagasa_chigai: 'どちらが何cm長いか', m_cm_tashi: 'mとcmの足し算', m_cm_hiki: 'mとcmの引き算',
    kasa_tashi: 'LとdLの足し算', kasa_hiki: 'LとdLの引き算',
    jikoku_ato: '○分後の時刻', jikoku_mae: '○分前の時刻', jikan: 'かかった時間（何分・何時間）',
    kakezan: '1つ分×いくつ分', bai: '○倍', kakezan_tashi: 'かけ算してから足す・引く',
    okane: 'おつり', hyaku: '100円玉○こ・10円玉△こで何円', hanbun: '半分（1/2）'
  };
  return { name: 'さんすう', label: '2年　文しょうだい', kuku: true, kotsu: true, types: TYPES, units: UNITS, order: TYPE_ORDER, gen: GEN, lessons: LESSONS, school: SCHOOL, defaultWeak: DEFAULT_WEAK, hints: HINTS };
});
