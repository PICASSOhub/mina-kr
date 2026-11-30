// ============================================================================
// アフィリエイト・ブランド設定ファイル（URL差し替えはこの1ファイルだけで完結）
// ※ url が空文字 "" の項目は通常閲覧時は非表示になり、デッドリンクを防ぎます。
// ※ URL末尾に ?demo_aff=1 を付けると、未承認状態でもレイアウトをプレビューできます。
// ============================================================================
window.KR_TUTOR_CONFIG = {
  brandTitle: "ミナの1分韓国語｜無料100フレーズ音声帳",
  instructorName: "ミナ",
  disclosureNote: "※本ページにはアフィリエイト広告（PR）およびサブ教材リンクが含まれます。",
  ttsNote: "※講師画像および収録音声100本はAI生成・AI音声合成（TTS）を使用しています。",
  tracks: [
    {
      id: "track_study",
      badge: "語学・聞き流し（PR）",
      title: "「もっと話せる・聞き取れる」ステップへ進むなら",
      items: [
        {
          id: "kfranc",
          tag: "PR｜無料体験",
          name: "初めて韓国語を習うなら【K-Franc】",
          desc: "マンツーマン中心で初心者でも話しやすい韓国語レッスン。まずは無料体験で発音や学習の進め方を試せます。",
          cta: "無料体験を見てみる",
          url: "https://af.moshimo.com/af/c/click?a_id=5934760&p_id=5308&pc_id=14476&pl_id=69378",
          impUrl: "https://i.moshimo.com/af/i/impression?a_id=5934760&p_id=5308&pc_id=14476&pl_id=69378"
        },
        {
          id: "kvillage",
          tag: "PR｜無料体験",
          name: "K Village 韓国語（教室・オンライン）",
          desc: "1レッスン550円〜学べる定番スクール。無料体験レッスンで平音・濃音・激音などの発音をチェックしてもらえます。",
          cta: "無料体験レッスンへ",
          url: "https://af.moshimo.com/af/c/click?a_id=5934761&p_id=2952&pc_id=6795&pl_id=37765",
          impUrl: "https://i.moshimo.com/af/i/impression?a_id=5934761&p_id=2952&pc_id=6795&pl_id=37765"
        },
        {
          id: "textbook_rakuten",
          tag: "PR｜定番テキスト",
          name: "初心者向け韓国語テキスト（楽天市場）",
          desc: "ハングルの仕組みや文法を体系的に1冊で整理したい時に手元に置ける定番入門書をまとめて探せます。",
          cta: "楽天市場で探す",
          url: "https://af.moshimo.com/af/c/click?a_id=5934736&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F%25E9%259F%2593%25E5%259B%25BD%25E8%25AA%259E%2B%25E5%2588%259D%25E5%25BF%2583%25E8%2580%2585%2B%25E3%2583%2586%25E3%2582%25AD%25E3%2582%25B9%25E3%2583%2588%2F",
          impUrl: "https://i.moshimo.com/af/i/impression?a_id=5934736&p_id=54&pc_id=54&pl_id=616"
        },
        {
          id: "audible",
          tag: "PR｜無料体験",
          name: "Amazon Audible（韓国語聞き流し）",
          desc: "通勤・散歩中に耳から韓国語フレーズ本を聞き流したい方向けの音声聴き放題プランです。",
          cta: "無料体験をチェック",
          url: "",
          impUrl: ""
        }
      ]
    },
    {
      id: "track_travel",
      badge: "渡韓・旅行準備（PR）",
      title: "渡韓前にまとめて済ませる旅の必須アイテム",
      items: [
        {
          id: "esim_rakuten",
          tag: "PR｜渡韓必需品",
          name: "韓国データ無制限 eSIM（楽天市場）",
          desc: "空港での受取・返却不要。出発前にQRコードを読み込むだけで到着直後からマップや音声帳が使えます。",
          cta: "楽天市場でeSIMを見る",
          url: "https://af.moshimo.com/af/c/click?a_id=5934736&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F%25E9%259F%2593%25E5%259B%25BD%2BeSIM%2F",
          impUrl: "https://i.moshimo.com/af/i/impression?a_id=5934736&p_id=54&pc_id=54&pl_id=616"
        },
        {
          id: "plug_rakuten",
          tag: "PR｜旅行小物",
          name: "韓国用SE変換プラグ・旅行小物（楽天市場）",
          desc: "韓国のコンセント（C/SEタイプ）対応の変換プラグなど、出発前に忘れないチェック枠。",
          cta: "楽天市場で確認する",
          url: "https://af.moshimo.com/af/c/click?a_id=5934736&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F%25E9%259F%2593%25E5%259B%25BD%2BSE%2B%25E5%25A4%2589%25E6%258F%259B%25E3%2583%2597%25E3%2583%25A9%25E3%2582%25B0%2F",
          impUrl: "https://i.moshimo.com/af/i/impression?a_id=5934736&p_id=54&pc_id=54&pl_id=616"
        },
        {
          id: "arex_klook",
          tag: "PR｜移動・予約",
          name: "仁川空港鉄道 AREX・現地チケット",
          desc: "仁川空港からソウル駅へ最速移動。事前予約で当日カウンターに並ばずスムーズに乗車できます。",
          cta: "予約ページを見る",
          url: "",
          impUrl: ""
        }
      ]
    }
  ],
  subProduct: {
    enabled: false,
    tag: "PC版Ankiユーザー向け（サブ教材）",
    name: "初級100フレーズ Desktop Anki用データ＋図解PDFパック（¥980）",
    desc: "PC版Ankiへ取り込んで忘却曲線で反復したい方向けのTSV＋MP3 100本ZIPです（iPhone公式AnkiMobileは別売有料のため、スマホだけの方は本ページの無料音声帳をおすすめします）。",
    cta: "BOOTH / noteで見る",
    url: ""
  }
};
