#!/bin/bash
# 2026-12-11 の 値段（子どもの 人数ごと）を Stripe に 作る。テスト環境でも 本番でも 同じ 手順
#   月払い: 1人目 2,200円、2人目から 1人 1,100円
#   年払い: 1人目 22,000円、2人目から 1人 11,000円
# 使い方: stripe login を 済ませてから  bash tools/stripe_prices.sh
# ※ 2026-12-11 から checkout 関数が 無ければ 自分で 作る（_shared.ts の ensurePrice）ので、ふだんは 実行しなくて よい
# 作った 値段には lookup_key（jibun_month_v2 / jibun_year_v2）を つけるので、Supabase 側の 設定は いらない
set -e
cd "$(dirname "$0")/.."

ACCT=$(stripe get /v1/account 2>/dev/null | python3 -c "import sys,json; print(json.load(sys.stdin).get('id',''))" || true)
if [ -z "$ACCT" ]; then echo "NG: Stripe に ログインして いません。先に  stripe login  を 実行して ください"; exit 1; fi
echo "1) Stripe アカウント $ACCT"

PROD=$(stripe products create --name "じぶんドリル（子ども1人ごと）" \
  -d "description=1人目 月2,200円・2人目から 月1,100円（年払いは 22,000円・11,000円）" 2>/dev/null \
  | python3 -c "import sys,json; print(json.load(sys.stdin)['id'])")
echo "2) 商品を 作りました: $PROD"

mk() {   # $1=interval $2=lookup_key $3=1人目 $4=2人目から $5=名前
  stripe prices create --product "$PROD" --currency jpy -d "recurring[interval]=$1" \
    -d billing_scheme=tiered -d tiers_mode=graduated \
    -d "tiers[0][up_to]=1" -d "tiers[0][unit_amount]=$3" \
    -d "tiers[1][up_to]=inf" -d "tiers[1][unit_amount]=$4" \
    -d "lookup_key=$2" -d transfer_lookup_key=true -d "nickname=$5" 2>/dev/null \
    | python3 -c "import sys,json; print(json.load(sys.stdin)['id'])"
}
M=$(mk month jibun_month_v2 2200 1100 "月払い（1人目2,200・2人目から1,100）")
Y=$(mk year jibun_year_v2 22000 11000 "年払い（1人目22,000・2人目から11,000）")
if [ -z "$M" ] || [ -z "$Y" ]; then echo "NG: 値段を 作れませんでした"; exit 1; fi
echo "3) 値段を 作りました: 月 $M ／ 年 $Y"
echo "PRICES OK。アプリの 購入画面は この 値段を 自動で 使います"
