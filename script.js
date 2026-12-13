/* =========================================================
   FICTION RADAR — script.js
   海外小説・翻訳小説ガイド

   1ファイルで index.html（一覧）と book.html（詳細）の
   両方に対応。作品データ（books 配列）は共通利用する。
   ページ判定：
     #sections    があれば一覧ページを描画
     #book-detail があれば詳細ページを描画
   ========================================================= */

/* ---------------------------------------------------------
   サイト全体設定
   --------------------------------------------------------- */
const siteLastUpdated = "2026-12-03"; // 最終更新日（毎週ここを更新）
const NEW_DAYS = 21;                  // addedDate からこの日数以内は自動でNEW扱い

/* セクション定義（トップページの表示順） */
const SECTIONS = [
  { id: "新着・注目の翻訳本", label: "新着・注目の翻訳本", note: "いま話題の翻訳本や、あらためて読みたい海外小説をピックアップ。", weekly: true },
  { id: "管理人おすすめ", label: "管理人おすすめ", note: "サイトの方向性に合う、推したい一冊。" },
  { id: "受賞作", label: "受賞作から探す", note: "世界の文学賞・ミステリー賞から。" },
  { id: "映像化原作", label: "映像化原作", note: "ドラマ・映画になった／なる原作。" },
  { id: "サスペンス・犯罪小説", label: "サスペンス・犯罪小説", note: "ページをめくる手が止まらない。" },
  { id: "社会派・ディストピア", label: "社会派・ディストピア", note: "いまの世界を映す物語。" },
  { id: "日本で読まれている海外小説", label: "日本で読まれている海外小説", note: "国内でも広く読まれる定番＆話題作。" },
  { id: "名作・定番", label: "名作・定番", note: "いつ読んでも色あせない一冊。" },
  { id: "翻訳待ちウォッチ", label: "翻訳待ちウォッチ", note: "まだ日本語版なし。これから来るかも？" },
];

/* バッジの色分け（CSSクラスに対応） */
const BADGE_CLASS = {
  "日本語版あり": "badge--ja",
  "受賞作": "badge--award",
  "映像化原作": "badge--screen",
  "話題の新刊": "badge--new",
  "名作": "badge--classic",
  "本屋大賞翻訳小説部門": "badge--jp",
  "このミス海外編": "badge--jp",
  "文春ミステリーベスト10": "badge--jp",
  "読書メーター高反応": "badge--reader",
  "ブクログ話題": "badge--reader",
  "翻訳待ち": "badge--wait",
  "管理人おすすめ": "badge--pick",
  "NEW": "badge--newest",
};

/* =========================================================
   作品データ
   ========================================================= */
const books = [
  {
    id: "prophet-song",
    primarySection: "新着・注目の翻訳本",   // TOP初期表示で出すセクション（重複防止）
    titleJa: "預言者の歌",
    titleOriginal: "Prophet Song",
    author: "ポール・リンチ",
    country: "アイルランド",

    publisherJa: "早川書房",
    labelJa: "ハヤカワ・プラス",
    translator: "栩木伸明",
    publicationDateJa: "2026年5月",
    formatJa: "単行本",
    translationStatus: "translated",
    isbnJa: "9784152105141",   // 日本語版ISBN（13桁推奨）。入れると NDLサーチ／Google Books 経由で書影自動取得を試行

    coverJa: "",
    coverOriginal: "assets/covers/prophet-song-original.jpg",
    coverAlt: "『預言者の歌』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/5210514.jpg",  // 外部の日本語版書影URL
    coverOriginalUrl: "",  // 外部の原書版書影URL
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0005210514/",    // 書影クリックで開く商品ページURL

    genre: ["社会派文学", "ディストピア"],
    mood: ["不穏", "重い", "社会派"],
    badges: ["日本語版あり", "受賞作"],
    awards: ["ブッカー賞"],
    japanRecognition: ["書評掲載多数"],
    readerReaction: "国内でも話題",

    adaptation: "",
    section: ["新着・注目の翻訳本", "受賞作", "社会派・ディストピア"],

    summary: "全体主義化するアイルランドで、家族を守ろうとする母親の視点から描かれる不穏な文学。",
    recommendedFor: "『侍女の物語』や『1984年』のような社会派ディストピアが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-15",
    addedDate: "2026-06-15",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【登場人物リスト】

エイリッシュ・スタック：
本作の主人公。科学者であり、母であり、崩れていく日常のなかで家族を守ろうとする人物。国家の変質を「大きな政治の話」としてではなく、家庭のなかに入り込んでくる恐怖として受け止めていく。

ラリー・スタック：
エイリッシュの夫。教員組合の幹部。国家権力の圧力にさらされ、家族の生活にも不穏な影を落としていく存在。

マーク：
エイリッシュとラリーの長男。成長しつつある息子として描かれ、政治や戦争の影響が若い世代にも及んでいくことを象徴する。

モリー：
エイリッシュとラリーの娘。家庭のなかの不安や変化を敏感に受け止める存在。

ベイリー：
エイリッシュとラリーの子ども。家族の日常が失われていく過程で、守るべき生活の象徴として印象に残る。

ベン：
エイリッシュとラリーの幼い子ども。まだ世界の変化を理解できない年齢であり、その無防備さが物語の切実さを強めている。

サイモン：
エイリッシュの父。老いや記憶の揺らぎを抱える存在として、家庭内の負荷と社会の崩壊が重なっていく。

【管理人メモ】

『預言者の歌』は、いわゆる近未来ディストピア小説でありながら、読み味としてはかなり『1984年』に近いものがあります。ただし、監視社会や全体主義を理念として描くというより、もっと生活に近いところで進む物語です。ある日突然、国家の空気が変わり、警察が家に来て、夫が消え、子どもたちの日常が壊れていきます。それは、ニュースの中の出来事ではなく、台所や玄関や子ども部屋にまで染み込んでくる変化。

怖いのは、世界が一気に壊れるわけではないところです。最初はまだ「何とかなる」と思えますし、少し待てば戻るかもしれない、自分の家族だけは守れるかもしれない、とも考えられます。けれど、その判断の遅れや希望そのものが、だんだん逃げ道を狭めていくのです。そこに、今読むべき切実さがあります。

『1984年』が国家による支配の完成形を描いた小説だとするなら、『預言者の歌』は、そこへ向かう途中で普通の人が何を失っていくのかを描いた小説ではないでしょうか。政治的なテーマは重いですが、中心にあるのは母親が家族を守ろうとする物語。その視点があるので、読後感が強く残ります。世界情勢や社会の分断が現実のものとして感じられる今、かなり刺さる一冊です。`,

    relatedBooks: ["侍女の物語", "1984年"],
    links: [{ label: "特集：2026年の海外小説おすすめ10選（第5位で紹介）", url: "best-translated-fiction-2026.html" }],
    originalYear: "2023年",
    editionsJa: [{"format": "単行本", "date": "2026年5月", "note": "ハヤカワ・プラス", "cover": true}],

    // 作品詳細ページ（新デザイン）用。DETAIL_V2_IDS に入っている作品だけで使う
    detail: {
      "catch": "国家が変わっていくのを、家の中から見る",
      "awards": [
        "2023年 ブッカー賞"
      ],
      "tags": [
        "ディストピア",
        "社会派",
        "不穏",
        "重い"
      ],
      "synopsis": "近未来のアイルランド。政府は全体主義へと傾き、教員組合の幹部である夫ラリーが国家警察に連行される。生物学の研究者で、四人の子の母でもあるエイリッシュは、夫の帰りを待つか、子どもたちを連れて国外へ逃れるかの決断を迫られていく。何とかなるはずだった日常は、少しずつ、しかし確実に崩れ始めていた。",
      "highlights": [
        "改行や段落の区切りを極端に絞った文体が、逃げ場のない不安をそのまま読者に流し込んできます。",
        "描かれるのは、全体主義を理念として語る物語というより、台所や子ども部屋にまで染み込んでくる国家の変化です。政治の大きな動きを、家族を守ろうとする母親の側から追っていく構成が、この作品ならではの切実さを生んでいます。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説おすすめ10選",
          "note": "第5位で紹介",
          "url": "best-translated-fiction-2026.html#rank5"
        },
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年5月の注目作",
          "url": "translated-fiction-2026.html#b-prophet-song"
        }
      ]
    },
  },
  {
    id: "the-housemaid",
    primarySection: "新着・注目の翻訳本",
    titleJa: "ハウスメイド",
    titleOriginal: "The Housemaid",
    author: "フリーダ・マクファデン",
    country: "アメリカ",

    publisherJa: "早川書房",
    translator: "高橋知子",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784151867019",
    coverJa: "",
    coverOriginal: "assets/covers/the-housemaid-original.jpg",
    coverAlt: "『ハウスメイド』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/614856.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000614856/",

    genre: ["心理スリラー", "サスペンス"],
    mood: ["どんでん返し", "イッキ読み", "不穏"],
    badges: ["日本語版あり", "話題の新刊", "読書メーター高反応", "映像化原作"],
    awards: [],
    japanRecognition: ["話題の翻訳ミステリー"],
    readerReaction: "SNS・読書アプリで高反応",

    adaptation: "映画化（2025年製作、日本では2026年11月27日公開）",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説", "日本で読まれている海外小説", "映像化原作"],

    summary: "裕福な家庭の住み込み家政婦として働き始めた女性。屋根裏部屋の鍵は、なぜ内側からかからないのか。",
    recommendedFor: "二転三転するイッキ読み系の心理スリラーが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-15",
    addedDate: "2026-06-12",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "",
    adminComment: "",

    relatedBooks: ["その女アレックス"],
    links: [{ label: "特集：2026年の海外小説カタログ（シリーズ第3作『ハウスメイド3 最後の秘密』を掲載）", url: "translated-fiction-2026.html#b-housemaid-3" }],
    originalYear: "2022年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2025年8月", "note": "ハヤカワ・ミステリ文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "内側から鍵のかからない、屋根裏部屋",
      "tags": [
        "心理スリラー",
        "どんでん返し",
        "イッキ読み"
      ],
      "synopsis": "裕福な家庭の住み込み家政婦として、ひとりの女性が働き始める。あてがわれた屋根裏部屋の鍵は、なぜか内側からかからない造りになっていた。",
      "highlights": [
        "住み込みの仕事を始めた家政婦の目を通して、裕福な家庭の内側をのぞく心理スリラーです。家の中で見聞きした小さな違和感が積み重なり、誰の言葉を信じていいのかが揺らいでいきます。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説カタログ",
          "note": "シリーズ第3作『ハウスメイド3 最後の秘密』を掲載",
          "url": "translated-fiction-2026.html#b-housemaid-3"
        }
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "ハウスメイド",
          "year": "2025年製作",
          "status": "日本では2026年11月27日公開",
          "links": [
            {
              "label": "作品情報（映画.com）",
              "url": "https://eiga.com/movie/105283/"
            }
          ]
        }
      ]
    },
  },
  {
    id: "where-the-crawdads-sing",
    primarySection: "映像化原作",
    titleJa: "ザリガニの鳴くところ",
    titleOriginal: "Where the Crawdads Sing",
    author: "ディーリア・オーエンズ",
    country: "アメリカ",

    publisherJa: "早川書房",
    translator: "友廣純",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784150415198",
    coverJa: "",
    coverOriginal: "assets/covers/where-the-crawdads-sing-original.jpg",
    coverAlt: "『ザリガニの鳴くところ』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/614440.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000031519/",

    genre: ["ミステリー", "翻訳文学"],
    mood: ["叙情的", "切ない", "謎解き"],
    badges: ["日本語版あり", "映像化原作", "本屋大賞翻訳小説部門", "ブクログ話題"],
    awards: [],
    japanRecognition: ["本屋大賞 翻訳小説部門", "ベストセラー"],
    readerReaction: "国内ロングセラー",

    adaptation: "映画化（2022年）",
    section: ["映像化原作", "日本で読まれている海外小説", "名作・定番"],

    summary: "湿地でひとり生きる少女と、ある男の死をめぐる謎。自然描写とミステリーが溶け合うベストセラー。",
    recommendedFor: "美しい自然描写と謎解きを同時に味わいたい人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-05-10",
    isNew: false,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: [],
    links: [],
    originalYear: "2018年",
    editionsJa: [{"format": "単行本", "date": "2020年3月"}, {"format": "文庫", "date": "2023年12月", "note": "ハヤカワ文庫NV", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "湿地の少女と、ひとりの男の死",
      "tags": [
        "ミステリー",
        "叙情的",
        "切ない"
      ],
      "synopsis": "ノースカロライナ州の湿地で、若い男の遺体が見つかる。村の人々が疑いの目を向けたのは、幼い頃に家族と離れ、湿地の小屋でひとり暮らしてきたカイアだった。事件を追う物語とともに、彼女が湿地で生きてきた歳月が描かれる。",
      "highlights": [
        "男の死をめぐる謎と、カイアが湿地でひとり育つ物語が並行して進みます。湿地の生き物や風景を細やかに描くことで、村の人々が「湿地の少女」と呼ぶ彼女の暮らしが、カイア自身の目線から見えてきます。"
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "ザリガニの鳴くところ",
          "year": "2022年",
          "status": "日本では2022年11月18日公開",
          "links": [
            {
              "label": "作品情報（ソニー・ピクチャーズ）",
              "url": "https://www.sonypictures.jp/corp/press/2022-09-16"
            }
          ]
        }
      ]
    },
  },
  {
    id: "santi",
    primarySection: "日本で読まれている海外小説",
    titleJa: "三体",
    titleOriginal: "三体 / The Three-Body Problem",
    author: "劉慈欣（リウ・ツーシン）",
    country: "中国",

    publisherJa: "早川書房",
    translator: "大森望・光吉さくら・ワン・チャイ（立原透耶 監修）",
    publicationDateJa: "",
    formatJa: "単行本／文庫",
    translationStatus: "translated",

    isbnJa: "9784150124342",
    coverJa: "",
    coverOriginal: "assets/covers/santi-original.jpg",
    coverAlt: "『三体』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/614488.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000012434/",

    genre: ["社会派文学", "ディストピア"],
    mood: ["スケール大", "硬派", "知的興奮"],
    badges: ["日本語版あり", "受賞作", "映像化原作"],
    awards: ["ヒューゴー賞"],
    japanRecognition: ["国内でも大ヒット"],
    readerReaction: "シリーズで話題継続",

    adaptation: "ドラマ化（配信）",
    section: ["受賞作", "映像化原作", "社会派・ディストピア", "日本で読まれている海外小説"],

    summary: "文化大革命から始まり、人類と異星文明の接触へ。壮大なスケールで描かれる中国発の話題作。",
    recommendedFor: "社会と科学が交差する重厚な物語を読みたい人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-05-01",
    isNew: false,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["1984年"],
    links: [],
    originalYear: "2008年（初出 2006年、雑誌連載）",
    editionsJa: [{"format": "単行本", "date": "2019年7月"}, {"format": "文庫", "date": "2024年2月", "note": "ハヤカワ文庫SF", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "科学者たちの連続自殺と、謎のゲーム「三体」",
      "awards": [
        "ヒューゴー賞"
      ],
      "tags": [
        "SF",
        "スケール大",
        "知的興奮"
      ],
      "synopsis": "文化大革命のさなか、若い科学者が、極秘計画の進む軍事基地に招かれる。時代が下り、ナノテク研究者の汪淼（ワン・ミャオ）は、科学者たちが相次いで自殺していると刑事から聞かされる。手がかりを求め、汪淼は「三体」というVRゲームに足を踏み入れる。",
      "highlights": [
        "文化大革命期の極秘計画、科学者の連続自殺、仮想世界のゲーム。一見ばらばらの出来事がつながるにつれ、物語の射程が一人の研究者から人類全体へ広がっていきます。"
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "三体（テンセント版）",
          "year": "2023年",
          "status": "日本ではWOWOWで放送・配信",
          "links": [
            {
              "label": "番組情報（WOWOW）",
              "url": "https://www.wowow.co.jp/detail/193550"
            }
          ]
        },
        {
          "kind": "ドラマ",
          "title": "三体（Netflix版）",
          "year": "2024年",
          "status": "Netflixで配信中",
          "links": [
            {
              "label": "Netflixで観る",
              "url": "https://www.netflix.com/jp/title/81024821"
            }
          ]
        }
      ],
      "featuredIn": [
        {
          "label": "『ニューロマンサー』完全読書ガイド",
          "note": "「次に読むなら」で紹介",
          "url": "neuromancer-guide.html"
        },
        {
          "label": "Apple TV版『ニューロマンサー』ドラマ最新情報",
          "note": "関連記事で紹介",
          "url": "neuromancer-apple-tv-drama.html"
        }
      ]
    },
  },
  {
    id: "the-handmaids-tale",
    primarySection: "社会派・ディストピア",
    titleJa: "侍女の物語",
    titleOriginal: "The Handmaid's Tale",
    author: "マーガレット・アトウッド",
    country: "カナダ",

    publisherJa: "早川書房",
    translator: "斎藤英治",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784151200113",
    coverJa: "",
    coverOriginal: "assets/covers/the-handmaids-tale-original.jpg",
    coverAlt: "『侍女の物語』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/611254.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000611254/",

    genre: ["ディストピア", "社会派文学"],
    mood: ["不穏", "静かな恐怖", "社会派"],
    badges: ["日本語版あり", "映像化原作", "名作"],
    awards: ["アーサー・C・クラーク賞"],
    japanRecognition: ["読み継がれる定番"],
    readerReaction: "ドラマ化で再評価",

    adaptation: "ドラマ化（『ハンドメイズ・テイル』）",
    section: ["映像化原作", "社会派・ディストピア", "名作・定番"],

    summary: "女性が出産の道具とされる近未来の管理社会。静かで容赦のないディストピアの古典。",
    recommendedFor: "『1984年』『預言者の歌』と並べて読みたい人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-04-20",
    isNew: false,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["1984年", "預言者の歌"],
    links: [],
    originalYear: "1985年",
    editionsJa: [{"format": "単行本", "date": "1990年3月", "note": "新潮社"}, {"format": "文庫", "date": "2001年10月", "note": "ハヤカワepi文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "娘と引き離された母は、監視のなかで出口を探す",
      "awards": [
        "アーサー・C・クラーク賞"
      ],
      "tags": [
        "ディストピア",
        "社会派",
        "静かな恐怖"
      ],
      "synopsis": "女性の自由が奪われた近未来。侍女のオブフレッドは、子を産む役目を課されて暮らしている。生き別れた娘にもう一度会いたいと願う彼女は、監視のなかで脱出の機会を探る。",
      "highlights": [
        "オブフレッドの語りを通して、自由を奪う制度が日々の暮らしにどう入り込むかが見えてきます。娘と離れて暮らす一人の女性の視点が、ディストピアの設定に切実さを与えています。",
        {
          "text": "マーガレット・アトウッドは、実在の殺人事件を題材にした『またの名をグレイス』の著者でもあります。こちらも2017年にミニシリーズ化されています。ドラマ版『侍女の物語』からアトウッドを知った方には、次に観る一作としてもおすすめです。",
          "links": [
            {
              "label": "Netflixで『またの名をグレイス』を見る",
              "url": "https://www.netflix.com/jp/title/80119411"
            }
          ]
        }
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "侍女の物語",
          "year": "1990年",
          "status": "日本では1991年公開",
          "links": [
            {
              "label": "作品情報（映画.com）",
              "url": "https://eiga.com/movie/45205/"
            }
          ]
        },
        {
          "kind": "ドラマ",
          "title": "ハンドメイズ・テイル／侍女の物語",
          "year": "2017年〜",
          "status": "Huluで配信中",
          "links": [
            {
              "label": "Huluで観る",
              "url": "https://www.hulu.jp/the-handmaids-tale"
            }
          ],
          "notes": [
            "ドラマ版『ハンドメイズ・テイル／侍女の物語』は、2017年の第69回プライムタイム・エミー賞で、ドラマシリーズ作品賞、主演女優賞（エリザベス・モス）、助演女優賞（アン・ダウド）、監督賞、脚本賞などを受賞。2018年のゴールデングローブ賞でも、テレビシリーズのドラマ部門で作品賞と主演女優賞を受賞しました。ピーボディ賞、英国アカデミー賞テレビ部門の国際番組賞、全米監督組合賞のドラマシリーズ部門にも選ばれています。",
            "とくにシーズン1が面白かったです。エリザベス・モスの表情や声を通して、言葉ひとつにも気をつけなければならない暮らしの緊張が伝わってきます。ドラマからこの世界に入るなら、まずシーズン1をおすすめします。"
          ]
        }
      ],
      "featuredIn": [
        {
          "label": "『ニューロマンサー』完全読書ガイド",
          "note": "「次に読むなら」で紹介",
          "url": "neuromancer-guide.html"
        }
      ],
      "adaptationNotes": [
        {
          "note": "ドラマ版の受賞歴（第69回エミー賞：ドラマシリーズ作品賞・主演女優賞・助演女優賞・監督賞・脚本賞）の確認先",
          "source": "Television Academy",
          "url": "https://www.televisionacademy.com/news/awards-news/69th-emmy-winners-recap"
        }
      ]
    },
  },
  {
    id: "nineteen-eighty-four",
    primarySection: "名作・定番",
    titleJa: "1984年",
    titleOriginal: "Nineteen Eighty-Four",
    author: "ジョージ・オーウェル",
    country: "イギリス",

    publisherJa: "早川書房",
    translator: "高橋和久（新訳版）",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784151200533",
    coverJa: "",
    coverOriginal: "assets/covers/nineteen-eighty-four-original.jpg",
    coverAlt: "『1984年』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/610293.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000610293/",

    genre: ["ディストピア", "社会派文学"],
    mood: ["不穏", "重い", "古典"],
    badges: ["日本語版あり", "名作", "映像化原作"],
    awards: [],
    japanRecognition: ["不朽の定番"],
    readerReaction: "世代を超えて読まれる",

    adaptation: "映画化",
    section: ["社会派・ディストピア", "名作・定番", "映像化原作"],

    summary: "監視と管理が行き届いた全体主義国家。ディストピア小説の原点にして到達点。",
    recommendedFor: "ディストピアの源流を一度は読んでおきたい人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-04-10",
    isNew: false,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

1949年刊行の古典ですが、新訳で読むと驚くほどすんなり入れました。文章に無駄がなく、過去の記録を書き換える仕事や、日常の隅々にまで入り込む監視といった設定が鮮烈です。主人公がどこまで自由に動けるのかが気になって、スリラーを読むようにページをめくりました。

2017年、トランプ第1次政権の発足直後に、米国で売れ行きが急伸したのも分かる気がします。言葉や記録の扱いを変えるだけで、何が事実なのかまで揺らいでいく社会。その怖さには、今読むからこその現実味がありました。ディストピアの古典を一冊読みたい人にも、近未来のひりつくSFを楽しみたい人にも、まずすすめたい一冊です。`,

    relatedBooks: ["侍女の物語"],
    links: [],
    originalYear: "1949年",
    editionsJa: [{"format": "単行本", "date": "1950年", "note": "文藝春秋新社、吉田健一・龍口直太郎訳"}, {"format": "文庫（新訳版）", "date": "2009年7月", "note": "ハヤカワepi文庫、高橋和久訳", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "過去を書き換えるのが、彼の仕事だった",
      "tags": [
        "ディストピア",
        "社会派",
        "古典"
      ],
      "synopsis": "党が人々の暮らしを監視する全体主義国家。真理省に勤めるウィンストン・スミスの仕事は、過去の記録を党の都合に合わせて書き換えることだった。ジュリアと恋に落ちた彼は、やがて反政府活動に惹かれていく。",
      "highlights": [
        "ディストピア小説の原点にして到達点といえる一冊です。のちの社会派ディストピアを読むうえでも、一度は手に取っておきたくなります。"
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "1984（マイケル・ラドフォード監督）",
          "year": "1984年",
          "links": [
            {
              "label": "映像化の歴史（BFI）",
              "url": "https://www.bfi.org.uk/features/nineteen-eighty-four-adaptations"
            }
          ]
        },
        {
          "kind": "映画",
          "title": "1984",
          "year": "1956年"
        },
        {
          "kind": "テレビドラマ",
          "title": "Nineteen Eighty-Four（BBC）",
          "year": "1954年"
        }
      ],
      "featuredIn": [
        {
          "label": "『ニューロマンサー』完全読書ガイド",
          "note": "「次に読むなら」で紹介",
          "url": "neuromancer-guide.html"
        }
      ]
    },
  },
  {
    id: "millennium-1",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "ミレニアム1 ドラゴン・タトゥーの女",
    titleOriginal: "Män som hatar kvinnor / The Girl with the Dragon Tattoo",
    author: "スティーグ・ラーソン",
    country: "スウェーデン",

    publisherJa: "早川書房",
    translator: "ヘレンハルメ美穂・岩澤雅利",
    publicationDateJa: "2011年",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784151792519",
    coverJa: "",
    coverOriginal: "assets/covers/millennium-1-original.jpg",
    coverAlt: "『ミレニアム1 ドラゴン・タトゥーの女』書影",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/610275.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000610275/",

    genre: ["犯罪小説", "サスペンス", "ミステリー"],
    mood: ["北欧ノワール", "重厚", "謎解き"],
    badges: ["日本語版あり", "受賞作", "映像化原作"],
    awards: ["ガラスの鍵賞"],
    japanRecognition: ["翻訳ミステリーの定番"],
    readerReaction: "シリーズで根強い人気",

    adaptation: "映画化（北欧版・ハリウッド版）",
    section: ["受賞作", "映像化原作", "サスペンス・犯罪小説"],

    summary: "失踪事件を追うジャーナリストと、天才ハッカーの女性。北欧ミステリーブームを牽引した一作。",
    recommendedFor: "硬派でボリュームのある北欧ノワールに浸りたい人に。",

    curatorPick: true,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-04-01",
    isNew: false,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【管理人メモ】

映画版のヒットで『ドラゴン・タトゥーの女』を知った人は多いのではないでしょうか。映像作品としての完成度も高いですが、原作には映画だけでは拾いきれない面白さがかなりあります。

原作の魅力は、事件の背景、人物の心理、社会の暗部が細かく積み上げられていくところです。リスベット・サランデルというキャラクターの異物感、傷、怒り、そして圧倒的な存在感も、活字で読むことでより深く伝わってきます。サスペンスとしての引きはもちろん強いですが、それだけでなく、北欧社会の影や暴力性をスタイリッシュかつ重厚に読ませる作品。

映画ではテンポよく整理されていた部分も、原作ではよりエグく、より複雑で、心理描写も緻密に描かれています。映画版が好きな人ほど、原作を読むとこの作品世界の厚みが増すはずです。映像化原作としても、北欧ミステリーの入口としても、かなりおすすめしたい一冊。`,

    relatedBooks: ["その女アレックス"],
    links: [{ label: "特集：2026年の海外小説カタログ（シリーズ第7部『ミレニアム7 鉤爪に捕らわれた女』文庫版を掲載）", url: "translated-fiction-2026.html#b-millennium-7" }],
    labelJa: "ハヤカワ・ミステリ文庫",
    originalYear: "2005年",
    editionsJa: [{"format": "単行本", "date": "2008年12月", "note": "上・下"}, {"format": "文庫", "date": "2011年9月", "note": "ハヤカワ・ミステリ文庫、上・下。書影は電子書籍の上・下合本版のもの", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "北欧ミステリを世界に広めた一冊",
      "awards": [
        "2006年 ガラスの鍵賞"
      ],
      "tags": [
        "北欧ミステリ",
        "重厚",
        "謎解き"
      ],
      "synopsis": "名誉毀損裁判に敗れたジャーナリストのミカエルは、大企業グループの元会長から、40年前に一族の島で姿を消した少女ハリエットの行方を調べてほしいと依頼を受けた。やがて調査に、天才ハッカーのリスベット・サランデルが加わる。",
      "highlights": [
        "閉ざされた一族の過去をたどる謎解きに、経済ジャーナリズムと社会派のテーマが重なり、上下巻の長さを一気に読ませます。リスベットという強烈な主人公の存在感も、シリーズが読み継がれる理由のひとつです。"
      ],
      "featuredIn": [
        {
          "label": "北欧ミステリ傑作30選",
          "note": "初めて読むなら、この5作品",
          "url": "nordic-mystery-best-30.html#n-millennium-1"
        },
        {
          "label": "【2026年】海外小説カタログ",
          "note": "シリーズ第7部『ミレニアム7 鉤爪に捕らわれた女』文庫版を掲載",
          "url": "translated-fiction-2026.html#b-millennium-7"
        }
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "ミレニアム ドラゴン・タトゥーの女（スウェーデン版）",
          "year": "2009年",
          "status": "日本では2010年公開",
          "links": [
            {
              "label": "作品情報（映画.com）",
              "url": "https://eiga.com/movie/54920/"
            }
          ]
        },
        {
          "kind": "映画",
          "title": "ドラゴン・タトゥーの女（デヴィッド・フィンチャー監督）",
          "year": "2011年",
          "status": "日本では2012年公開",
          "links": [
            {
              "label": "作品情報（映画.com）",
              "url": "https://eiga.com/movie/56065/"
            }
          ]
        }
      ]
    },
  },
  {
    id: "alex",
    primarySection: "受賞作",
    titleJa: "その女アレックス",
    titleOriginal: "Alex",
    author: "ピエール・ルメートル",
    country: "フランス",

    publisherJa: "文藝春秋",
    translator: "橘明美",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784167901967",
    coverJa: "",
    coverOriginal: "assets/covers/alex-original.jpg",
    coverAlt: "『その女アレックス』書影",
    coverJaUrl: "https://b-bunshun.ismcdn.jp/mwimgs/b/8/480/img_b8e26d5875c1166c97b21d755089d52310024531.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://books.bunshun.jp/ud/book/num/9784167901967",

    genre: ["犯罪小説", "心理スリラー", "ミステリー"],
    mood: ["どんでん返し", "緊迫", "イッキ読み"],
    badges: ["日本語版あり", "受賞作", "このミス海外編", "文春ミステリーベスト10"],
    awards: ["CWAインターナショナル・ダガー賞"],
    japanRecognition: ["このミス海外編 1位", "文春ミステリーベスト10"],
    readerReaction: "国内でも各賞を席巻",

    adaptation: "",
    section: ["受賞作", "サスペンス・犯罪小説", "日本で読まれている海外小説"],

    summary: "監禁された女アレックス。物語の構図がまるごとひっくり返る、フレンチ・サスペンスの代表作。",
    recommendedFor: "予想を裏切られる構成のミステリーが好きな人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-03-20",
    isNew: false,

    hasAdminComment: false,
    adminCommentTitle: "",
    adminComment: "",

    relatedBooks: ["ハウスメイド", "羊たちの沈黙"],
    links: [],
    originalYear: "2011年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2014年9月", "note": "文春文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "連れ去られた女を、警察は見つけられるか",
      "awards": [
        "2013年 CWAインターナショナル・ダガー賞（共同受賞）"
      ],
      "tags": [
        "フレンチ・サスペンス",
        "どんでん返し",
        "緊迫"
      ],
      "synopsis": "アレックスという女性が何者かに連れ去られ、監禁される。死を目前にした彼女の行方を、警察が追い始める。",
      "highlights": [
        "読み進めるうちに物語の構図がまるごとひっくり返る、フレンチ・サスペンスの代表作です。予想を裏切られる構成のミステリーが好きな人に向いています。"
      ],
      "adaptationNotes": [
        {
          "note": "2014年、Elberon Entertainment（ジェームズ・B・ハリス）が映画化権を取得。現在の進行は未確認",
          "source": "Livres Hebdo（2014年1月23日）",
          "url": "https://www.livreshebdo.fr/article/les-droits-dun-roman-de-pierre-lemaitre-acquis-pour-le-cinema"
        }
      ]
    },
  },
  {
    id: "silence-of-the-lambs",
    primarySection: "名作・定番",
    titleJa: "羊たちの沈黙",
    titleOriginal: "The Silence of the Lambs",
    author: "トマス・ハリス",
    country: "アメリカ",

    publisherJa: "新潮社",
    translator: "高見浩（新訳版）",
    publicationDateJa: "",
    formatJa: "文庫",
    translationStatus: "translated",

    isbnJa: "9784102167083",
    coverJa: "",
    coverOriginal: "assets/covers/silence-of-the-lambs-original.jpg",
    coverAlt: "『羊たちの沈黙』書影",
    coverJaUrl: "https://www.shinchosha.co.jp/images_v2/book/cover/216708/216708_l.jpg",
    coverOriginalUrl: "",
    purchaseUrl: "https://www.shinchosha.co.jp/book/216708/",

    genre: ["犯罪小説", "サスペンス", "心理スリラー"],
    mood: ["緊迫", "恐怖", "心理戦"],
    badges: ["日本語版あり", "映像化原作", "名作"],
    awards: [],
    japanRecognition: ["翻訳ミステリーの古典"],
    readerReaction: "映画と並ぶ知名度",

    adaptation: "映画化（アカデミー賞作品賞）",
    section: ["映像化原作", "サスペンス・犯罪小説", "名作・定番"],

    summary: "FBI訓練生クラリスと、獄中の天才精神科医ハンニバル・レクター。心理戦サスペンスの金字塔。",
    recommendedFor: "犯人との心理戦を味わうクライムスリラーが好きな人に。",

    curatorPick: false,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-03-10",
    isNew: false,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["その女アレックス"],
    links: [],
    originalYear: "1988年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "1989年9月", "note": "新潮文庫、菊池光訳"}, {"format": "文庫（新訳版）", "date": "2012年1月", "note": "新潮文庫、高見浩訳、上・下。書影は上巻", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "FBI訓練生と、獄中の天才精神科医",
      "tags": [
        "心理戦",
        "緊迫",
        "クライムスリラー"
      ],
      "synopsis": "連続殺人事件の捜査に加わったFBI訓練生クラリス・スターリングは、犯人像を探るため、拘禁中の精神科医ハンニバル・レクターに会いに行く。助言を求めるクラリスに、かつて患者たちを殺害したレクターは鋭い問いを返してくる。",
      "highlights": [
        "連続殺人の捜査と並んで読ませるのが、クラリスとレクターの会話です。一つの手がかりを得ようとするたびに、クラリス自身も相手に探られる。その緊張が二人のやり取りを支えています。"
      ],
      "adaptations": [
        {
          "kind": "映画",
          "title": "羊たちの沈黙",
          "year": "1991年",
          "status": "Netflixで配信中",
          "links": [
            {
              "label": "Netflixで観る",
              "url": "https://www.netflix.com/jp/title/14546747"
            }
          ]
        }
      ]
    },
  },

  /* ---- 管理人おすすめ（追加） ---- */
  {
    id: "stone-circle",
    titleJa: "ストーンサークルの殺人",
    titleOriginal: "The Puppet Show",
    author: "M・W・クレイヴン",
    country: "イギリス",

    publisherJa: "早川書房",
    translator: "東野さやか",
    publicationDateJa: "2020年",
    formatJa: "文庫",
    translationStatus: "translated",

    coverJa: "",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/613012.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『ストーンサークルの殺人』書影",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000613012/",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["不穏", "ページターナー", "英国ミステリー"],
    badges: ["管理人おすすめ", "日本語版あり", "受賞作"],
    awards: ["CWAゴールド・ダガー賞"],
    japanRecognition: [],
    readerReaction: "",

    adaptation: "",
    section: ["管理人おすすめ", "サスペンス・犯罪小説", "受賞作"],
    primarySection: "管理人おすすめ",

    summary: "英国推理作家協会賞ゴールド・ダガー賞を受賞した、英国ミステリーらしい不穏さと謎解きの面白さを楽しめる一冊。",
    recommendedFor: "海外ミステリーのシリーズものや、じっくり読ませる犯罪小説が好きな人に。",

    curatorPick: true,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-06-17",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【管理人メモ】

主人公のワシントン・ポーをはじめ、登場人物たちの凹凸のあるキャラクターがとにかく魅力的です。完璧なヒーローではなく、それぞれにクセや不器用さ、偏りを抱えた人たち。その人物像が事件の捜査と絡み合い、単なる謎解き以上に「この人たちをもっと見ていたい」と思わせてくれます。

事件そのものの謎も、かなり強力。猟奇性や不穏さで引っ張るだけではなく、なぜそうなったのか、次に何が明かされるのかというサスペンスの推進力が抜群です。1センテンスが比較的短く、文末ごとに小さなクリフハンガーが仕込まれているようなリズムがあって、文章そのものにもスピード感があります。

英国ミステリーらしい暗さと、ページターナーとしての読みやすさのバランスもかなり良く、重たい事件を扱いながらも、とにかく読む手が止まりません。ワシントン・ポーのシリーズは、キャラクター、謎、テンポの三拍子が揃っていて、個人的にはシリーズすべてが最高と言いたくなるくらい好きな作品です。`,

    relatedBooks: ["殺人者の顔", "ミレニアム1 ドラゴン・タトゥーの女", "その女アレックス"],
    links: [{ label: "特集：2026年の海外小説カタログ（シリーズ最新刊『ブラッディダイスの殺人』を掲載）", url: "translated-fiction-2026.html#b-the-final-vow" }],
    labelJa: "ハヤカワ・ミステリ文庫",
    isbnJa: "9784151842511",
    originalYear: "2018年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2020年9月", "note": "ハヤカワ・ミステリ文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "焼かれた遺体に刻まれていた、刑事の名前",
      "awards": [
        "2019年 CWAゴールド・ダガー賞"
      ],
      "tags": [
        "英国ミステリ",
        "警察小説",
        "バディ"
      ],
      "synopsis": "英国北西部カンブリア州。古代の環状列石で、焼かれた男性の遺体が相次いで見つかる。停職処分を受けていた部長刑事ワシントン・ポーは、遺体の一つに自分の名前が刻まれていたことで、捜査に呼び戻される。組むことになったのは、人付き合いが苦手な天才分析官ティリー・ブラッドショーだった。犯人はなぜ、ポーを事件に引き込もうとしたのか。",
      "highlights": [
        "英国の荒涼とした風景、猟奇的な連続殺人、そして型破りな刑事と天才分析官のコンビ。重苦しい事件を扱いながらも、ポーとティリーの掛け合いが絶妙で、二人の関係そのものが読み進める楽しみになっています。",
        "謎解き、警察小説、バディものの面白さが一冊に詰まった作品。〈ワシントン・ポー〉シリーズの第1作で、現代の英国ミステリをこれから読み始めたい人にもおすすめです。"
      ],
      "featuredIn": [
        {
          "label": "CWAダガー賞受賞作30選",
          "note": "2019年の受賞作として紹介",
          "url": "cwa-gold-dagger.html#c-puppet-show"
        },
        {
          "label": "【2026年】海外小説カタログ",
          "note": "シリーズ最新刊『ブラッディダイスの殺人』を掲載",
          "url": "translated-fiction-2026.html#b-the-final-vow"
        },
        {
          "label": "【2026年】海外小説おすすめ10選",
          "note": "シリーズ第7作『ブラッディダイスの殺人』を第2位で紹介",
          "url": "best-translated-fiction-2026.html#rank2"
        }
      ],
      "adaptationNotes": [
        {
          "note": "2018年、原著 The Puppet Show のテレビ化権をStudio Lambertが取得。現在の進行は未確認",
          "source": "The Bookseller（2018年）",
          "url": "https://thebookseller.com/news/cravens-puppet-show-snapped-tv-734161"
        }
      ]
    },
  },
  {
    id: "faceless-killers",
    titleJa: "殺人者の顔",
    titleOriginal: "Mördare utan ansikte",
    author: "ヘニング・マンケル",
    country: "スウェーデン",

    publisherJa: "東京創元社",
    translator: "柳沢由実子",
    publicationDateJa: "2001年",
    formatJa: "文庫",
    translationStatus: "translated",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/20902.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『殺人者の顔』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488209025",

    genre: ["犯罪小説", "ミステリー", "北欧ミステリー"],
    mood: ["重厚", "硬派", "北欧ノワール"],
    badges: ["管理人おすすめ", "日本語版あり", "受賞作", "映像化原作", "名作"],
    awards: ["ガラスの鍵賞"],
    japanRecognition: [],
    readerReaction: "",

    adaptation: "『刑事ヴァランダー』『新米刑事ヴァランダー』など、ヴァランダー刑事シリーズとして映像化。",
    section: ["管理人おすすめ", "サスペンス・犯罪小説", "受賞作", "映像化原作", "名作・定番"],
    primarySection: "管理人おすすめ",

    summary: "北欧ミステリーの代表的シリーズの入口として読みたい、重厚な犯罪小説。ヴァランダー刑事シリーズとして映像化もされている。",
    recommendedFor: "北欧ミステリー、警察小説、硬派な犯罪小説が好きな人に。",

    curatorPick: true,
    weeklyPick: false,
    weeklyIssue: "",
    addedDate: "2026-06-17",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【登場人物リスト】

クルト・ヴァランダー：
本作の主人公。スウェーデン南部の町イースタで働く刑事。事件を追う警察官であると同時に、離婚、家族関係、孤独、老いへの不安を抱えたひとりの人間として描かれる。

リードベリ：
ヴァランダーの同僚刑事。経験豊かな捜査官として、ヴァランダーを支える存在。

リンダ：
ヴァランダーの娘。父娘関係のぎこちなさや、ヴァランダー自身の家庭面での葛藤を映し出す存在。

モナ：
ヴァランダーの別れた妻。ヴァランダーの私生活の不安定さを象徴する人物。

ビョルク：
警察署長。組織のなかで事件に対応する立場として登場する。

マーティンソン：
ヴァランダーの同僚刑事。捜査チームの一員。

スヴェードベリ：
ヴァランダーの同僚刑事。捜査チームの一員。

ニーベリ：
鑑識担当。現場捜査を支える人物。

【管理人メモ】

『殺人者の顔』は、まさに「これぞ北欧ミステリ」という入口の一冊です。派手なトリックやスピード感で押し切るタイプではなく、寒々とした土地の空気、社会の不安、移民問題、地方都市の閉塞感、警察組織の疲弊が、事件の捜査とじわじわ重なっていきます。犯罪小説でありながら、社会小説としての読み応えが強い作品です。

主人公のヴァランダーも、単に有能な刑事として描かれるわけではありません。離婚後の孤独、娘との距離、老いた父との関係、自分自身の生活の荒れ方など、事件とは別のところでも常に揺れている人物です。その弱さや不器用さがあるから、捜査の重さがただの謎解きではなく、ひとりの人間が社会の暗部に向き合っていく物語として響いてきます。

北欧ミステリらしい重厚さは、事件そのものの残酷さだけではなく、「なぜこういう事件が起きる社会になってしまったのか」という問いにあるのではないでしょうか。ヴァランダー刑事シリーズは『刑事ヴァランダー』や『新米刑事ヴァランダー』など映像化作品にもつながっていますが、原作の魅力はやはりこの暗さと厚み。静かで重いのに、読み進める手が止まらないタイプの犯罪小説です。`,

    relatedBooks: ["ストーンサークルの殺人", "ミレニアム1 ドラゴン・タトゥーの女", "その女アレックス"],
    links: [],
    labelJa: "創元推理文庫",
    isbnJa: "9784488209025",
    originalYear: "1991年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2001年1月", "note": "創元推理文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "北欧警察小説の流れはここから",
      "awards": [
        "1992年 ガラスの鍵賞"
      ],
      "tags": [
        "北欧ミステリ",
        "警察小説",
        "重厚"
      ],
      "synopsis": "雪の予感がする冬の早朝、スウェーデン南部の農村で老夫婦が襲われた。夫は殺され、妻は「外国の」という言葉を残して息を引き取る。捜査を担うのは、イースタ署の刑事クルト・ヴァランダー。",
      "highlights": [
        "捜査は地道で、事件の行方とともに外国人排斥へ傾く世論や、家族とのすれ違いに悩むヴァランダー自身の姿が描かれます。派手さよりも、社会と個人の疲れが重なる重みで読ませる作品です。巻を追うごとに変わっていくヴァランダーの人生も追いたくなる、北欧警察小説の基本形。",
        "シリーズでは、『目くらましの道』が2001年のCWAゴールド・ダガー賞を受賞しています。"
      ],
      "featuredIn": [
        {
          "label": "北欧ミステリ傑作30選",
          "note": "初めて読むなら、この5作品",
          "url": "nordic-mystery-best-30.html#n-faceless-killers"
        }
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "Wallander: Mördare utan ansikte（スウェーデン・SVT）",
          "year": "1995年"
        },
        {
          "kind": "ドラマ",
          "title": "Wallander シーズン2 第1話「Faceless Killers」（英国・BBC）",
          "year": "2010年",
          "links": [
            {
              "label": "エピソード情報（PBS）",
              "url": "https://www.pbs.org/wgbh/masterpiece/shows/wallander/episodes/s2-e1"
            }
          ]
        }
      ]
    },
  },

  /* ---- 今週の追加（2026-06-22） ---- */
  {
    id: "wasureta-towa-iwasenai",
    primarySection: "管理人おすすめ",
    titleJa: "忘れたとは言わせない",
    titleOriginal: "Rotvälta",
    author: "トーヴェ・アルステルダール",
    country: "スウェーデン",

    publisherJa: "KADOKAWA",
    translator: "染田屋茂",
    publicationDateJa: "2023年12月（角川文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784041145593",

    coverJa: "",
    coverJaUrl: "https://cdn.kdkw.jp/cover_1000/322309/322309001227.webp",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『忘れたとは言わせない』書影",
    purchaseUrl: "https://www.kadokawa.co.jp/product/322309001227/",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["北欧ミステリー", "警察小説", "重厚"],
    badges: ["管理人おすすめ", "日本語版あり", "受賞作"],
    awards: ["スウェーデン推理作家アカデミー最優秀長篇賞", "ガラスの鍵賞"],
    japanRecognition: [],
    readerReaction: "国内でも読まれる北欧ミステリー",

    adaptation: "",
    section: ["管理人おすすめ", "受賞作", "サスペンス・犯罪小説", "新着・注目の翻訳本"],

    summary: "14歳で凶悪事件を自白した男が、23年後に釈放されて帰郷した矢先、父親が死体で発見される。同郷の女性警察官の捜査から、過去の別の事件が浮かび上がる北欧の警察小説。",
    recommendedFor: "閉鎖的な地方を舞台にした北欧ミステリーや、骨太な警察小説が好きな人に。",

    curatorPick: true,
    weeklyPick: true,
    weeklyIssue: "2026-06-22",
    addedDate: "2026-06-22",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【管理人メモ】

スウェーデン推理作家アカデミー最優秀長篇賞とガラスの鍵賞を受賞しているだけあって、北欧ミステリーらしい不穏さと社会性はしっかりあります。ただ、読後の印象としては、重厚すぎて読み進めるのに体力がいるタイプというより、かなりサクサク読める作品でした。

事件の背景には重さがあり、扱っているテーマも軽くはありません。それでも、構成の見通しがよく、次に何が分かるのか、誰が何を隠しているのかを追っていく推進力があります。ページをめくる手が止まらないタイプの北欧ミステリーで、受賞作だからと身構えすぎずに読めるのがいいところです。

北欧ミステリーというと、社会の暗部、過去の傷、沈んだ空気感が魅力ですが、本作はそこに読みやすさも加わっています。重さとテンポのバランスがよく、ミステリーとしての引きも十分。北欧ものを読みたいけれど、あまりに重すぎる作品は少し構えてしまう、という人にもすすめやすい一冊です。`,

    relatedBooks: ["殺人者の顔", "ミレニアム1 ドラゴン・タトゥーの女"],
    links: [],
    originalYear: "2020年",
    editionsJa: [{"format": "単行本", "date": "2022年8月"}, {"format": "文庫", "date": "2023年12月", "note": "角川文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "23年ぶりの帰郷と、父の死",
      "awards": [
        "スウェーデン推理作家アカデミー最優秀長篇賞",
        "2021年 ガラスの鍵賞"
      ],
      "tags": [
        "北欧ミステリ",
        "警察小説",
        "重厚"
      ],
      "synopsis": "14歳で凶悪事件を自白し、施設で育った男がいる。23年後に釈放されて故郷へ戻った矢先、父親が死体で発見された。同郷の女性警察官が捜査を進めるうちに、過去の別の事件が浮かび上がってくる。",
      "highlights": [
        "閉鎖的な地方を舞台に、過去と現在の事件が重なっていく北欧の警察小説です。骨太な犯罪小説が好きな人に向いています。"
      ],
      "adaptationNotes": [
        {
          "note": "2021年、原著 Rotvälta などの米国でのテレビ化の可能性が報じられた（指示書の記載）",
          "source": "スウェーデン公共ラジオ（記事URL未確認）",
          "url": ""
        }
      ],
      "featuredIn": [
        {
          "label": "北欧ミステリ傑作30選",
          "note": "ガラスの鍵賞の歴代受賞作一覧（2021年の受賞作）",
          "url": "nordic-mystery-best-30.html#gk2020s"
        }
      ]
    },
  },
  {
    id: "mabataki-sura-yurusanai",
    primarySection: "新着・注目の翻訳本",
    titleJa: "瞬きすら許さない",
    titleOriginal: "In the Blink of an Eye",
    author: "ジョー・キャラハン",
    country: "イギリス",

    publisherJa: "東京創元社",
    translator: "吉野弘人",
    publicationDateJa: "2026年3月",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784488259051",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/25905.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『瞬きすら許さない』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488259051",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["英国ミステリー", "バディ", "ページターナー"],
    badges: ["日本語版あり", "受賞作", "話題の新刊"],
    awards: ["CWAジョン・クリーシー・ダガー賞", "シークストン・オールドペキュリア犯罪小説賞"],
    japanRecognition: [],
    readerReaction: "刊行前から注目を集めた話題作",

    adaptation: "",
    section: ["新着・注目の翻訳本", "受賞作", "サスペンス・犯罪小説"],

    summary: "百戦錬磨の警視正と、新たに導入されたAI捜査官がバディを組み、難事件に挑む。英国発の近未来クライム・ミステリー。",
    recommendedFor: "英国ミステリーやバディもの、新感覚のクライム・ミステリーを試したい人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-22",
    addedDate: "2026-06-22",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

ホログラムの姿で現れるAI捜査官ロックと、人間の警視正キャット、この二人のやり取りが面白くて、捜査の行方とあわせて次の展開がずっと気になりました。場面が目に浮かびやすく、文章にも自然なリズムがあって、ページをめくる手が止まりませんでした。

印象に残ったのは、日常の言葉や態度ににじむ偏見や人種をめぐる問題、家族を亡くした人や、大切な人の行方が分からないまま待ち続ける人の喪失感です。そうした繊細な心理を、澱みのない文体で描いています。近い将来、こんな捜査が本当にありそうだと思えるリアリティにもわくわくしました。傑作です。`,

    relatedBooks: ["その女アレックス", "ストーンサークルの殺人"],
    links: [],
    originalYear: "2023年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2026年3月", "note": "創元推理文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "休職明けの警視正と、AI捜査官",
      "awards": [
        "2024年 CWAジョン・クリーシー・ダガー賞（最優秀新人賞）",
        "シークストン・オールドペキュリア犯罪小説賞"
      ],
      "tags": [
        "英国ミステリ",
        "警察小説",
        "バディ"
      ],
      "synopsis": "姿を消した青年の行方を追うことになった、休職明けの警視正キャット。捜査の相棒に選ばれたのは、ロックという名のAI捜査官だった。",
      "highlights": [
        "人間とAIのコンビが失踪事件の真相に迫る、新しい英国警察小説です。「ミステリが読みたい！2027年版」海外篇で第13位に選ばれました（東京創元社の発表より）。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年3月の注目作",
          "url": "translated-fiction-2026.html#b-in-the-blink-of-an-eye"
        }
      ]
    },
  },

  {
    id: "taiwan-manyu",
    primarySection: "日本で読まれている海外小説",
    titleJa: "台湾漫遊鉄道のふたり",
    titleOriginal: "臺灣漫遊錄",
    author: "楊双子",
    country: "台湾",

    publisherJa: "中央公論新社",
    translator: "三浦裕子",
    publicationDateJa: "2023年4月",
    formatJa: "単行本",
    translationStatus: "translated",
    isbnJa: "9784120056529",

    coverJa: "",
    coverJaUrl: "https://www.chuko.co.jp/z-general/book-covers/005652.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『台湾漫遊鉄道のふたり』書影",
    purchaseUrl: "https://www.chuko.co.jp/product/005652/",

    genre: ["翻訳文学", "社会派文学"],
    mood: ["叙情的", "食と旅", "文芸"],
    badges: ["日本語版あり", "受賞作"],
    awards: ["国際ブッカー賞（英訳版）", "全米図書賞 翻訳部門（英訳版）", "日本翻訳大賞"],
    japanRecognition: [],
    readerReaction: "国際的な受賞で世界的に注目",

    adaptation: "",
    section: ["日本で読まれている海外小説", "受賞作", "新着・注目の翻訳本"],

    summary: "1938年、日本統治下の台湾。縦貫鉄道で各地を巡る日本人作家と、通訳を務める台湾人女性の間に、食と旅を通して静かな絆が育っていく。",
    recommendedFor: "食や旅の描写が好きな人、静かに沁みる翻訳文学・受賞作を読みたい人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-22",
    addedDate: "2026-06-22",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: [],
    links: [],
    originalYear: "2020年",
    editionsJa: [{"format": "単行本", "date": "2023年4月", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "1938年、台湾縦貫鉄道で食をめぐる二人旅",
      "awards": [
        "2026年 国際ブッカー賞（英訳版）",
        "2024年 全米図書賞 翻訳部門（英訳版）",
        "日本翻訳大賞"
      ],
      "tags": [
        "翻訳文学",
        "食と旅",
        "叙情的"
      ],
      "synopsis": "1938年、日本統治下の台湾。日本人作家と、通訳を務める台湾人女性が、縦貫鉄道で各地を巡る。食と旅を重ねるうちに、二人の間には静かで深い絆が育っていく。",
      "highlights": [
        "土地ごとの料理と旅の描写を通して、二人の関係と時代の影が静かに浮かび上がる翻訳文学です。食や旅の物語が好きな人にも手に取ってほしい一冊。"
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "日台共同制作（台湾・世界軟性製作と日本側パートナー）",
          "status": "開発中",
          "dev": true,
          "links": [
            {
              "label": "報道（Taipei Times／中央通信社）",
              "url": "https://www.taipeitimes.com/News/taiwan/archives/2026/05/23/2003857831"
            }
          ]
        }
      ]
    },
  },
  {
    id: "sokoku-naki-monotachi-e",
    primarySection: "受賞作",
    titleJa: "祖国なき者たちへ",
    titleOriginal: "Stateless",
    author: "エリザベス・ウェイン",
    country: "イギリス",

    publisherJa: "東京創元社",
    translator: "吉澤康子",
    publicationDateJa: "2026年4月",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784488252069",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/25206.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『祖国なき者たちへ』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488252069",

    genre: ["ミステリー", "サスペンス"],
    mood: ["歴史ミステリ", "爽快", "空と冒険"],
    badges: ["日本語版あり", "受賞作", "話題の新刊"],
    awards: ["国際スリラー作家協会賞（YA部門）"],
    japanRecognition: [],
    readerReaction: "刊行時に話題",

    adaptation: "",
    section: ["受賞作", "新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "1937年、ヨーロッパの青少年エアレースのさなかに、飛行機の不審な墜落死が起きる。唯一の女性パイロットが真相を追う、『コードネーム・ヴェリティ』の著者による歴史ミステリ。",
    recommendedFor: "歴史ミステリや、空と冒険を舞台にした謎解きが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-22",
    addedDate: "2026-06-22",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["瞬きすら許さない", "ストーンサークルの殺人"],
    links: [],
    originalYear: "2023年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2026年4月", "note": "創元推理文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "空のレースで起きた、不審な墜落死",
      "awards": [
        "国際スリラー作家協会賞（YA部門）"
      ],
      "tags": [
        "歴史ミステリ",
        "空と冒険",
        "爽快"
      ],
      "synopsis": "1937年、ヨーロッパの青少年エアレースのさなかに、飛行機の不審な墜落死が起きる。唯一の女性パイロットが、その真相を追っていく。",
      "highlights": [
        "『コードネーム・ヴェリティ』の著者による、爽快な歴史ミステリです。空と冒険を舞台にした謎解きが好きな人に向いています。"
      ]
    },
  },
  {
    id: "anna-o",
    primarySection: "映像化原作",
    titleJa: "眠れるアンナ・O",
    titleOriginal: "Anna O",
    author: "マシュー・ブレイク",
    country: "イギリス",

    publisherJa: "新潮社",
    translator: "池田真紀子",
    publicationDateJa: "2025年7月（新潮文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784102410219",

    coverJa: "",
    coverJaUrl: "https://www.shinchosha.co.jp/images_v2/book/cover/241021/241021_l.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『眠れるアンナ・O』書影",
    purchaseUrl: "https://www.shinchosha.co.jp/book/241021/",

    genre: ["心理スリラー", "サスペンス", "ミステリー"],
    mood: ["不穏", "どんでん返し", "イッキ読み"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: ["翻訳ミステリーで話題"],
    readerReaction: "ドラマ化で再注目",

    adaptation: "映像化企画が進行中（Warner Bros. Television／Netflix）",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説", "日本で読まれている海外小説"],

    summary: "友人殺害の容疑をかけられたまま4年間眠り続ける女性アンナ。眠りと犯罪の専門家が、彼女を目覚めさせる任務に挑む。英国発の心理スリラー。",
    recommendedFor: "『ハウスメイド』のようなイッキ読み系の心理スリラーが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-06-22",
    addedDate: "2026-06-22",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["ハウスメイド", "その女アレックス"],
    links: [],
    originalYear: "2024年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2025年7月", "note": "新潮文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "4年間眠り続ける、殺人の容疑者",
      "tags": [
        "心理スリラー",
        "どんでん返し",
        "不穏"
      ],
      "synopsis": "友人殺害の容疑をかけられたまま、アンナは4年間眠り続けている。眠りと犯罪の専門家が、彼女を目覚めさせる任務に挑む。",
      "highlights": [
        "容疑者が眠り続けているため、事件の真相を知るには、まず本人を目覚めさせなければならない。捜査の前提そのものに謎がある、眠りを題材にした心理スリラーです。"
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "Netflix向け（Warner Bros. Television／Berlanti Productions）",
          "status": "開発中",
          "dev": true,
          "links": [
            {
              "label": "公式発表（著者のエージェンシー）",
              "url": "https://www.madeleinemilburn.co.uk/news/film-tv/tv-adaptation-of-matthew-blakes-anna-o-to-be-developed-for-netflix/"
            }
          ]
        }
      ]
    },
  },

  {
    id: "anomaly",
    primarySection: "受賞作",
    titleJa: "異常【アノマリー】",
    titleOriginal: "L'Anomalie",
    author: "エルヴェ・ル・テリエ",
    country: "フランス",

    publisherJa: "早川書房",
    translator: "加藤かおり",
    publicationDateJa: "",
    formatJa: "単行本",
    translationStatus: "translated",
    isbnJa: "9784152100795",

    coverJa: "",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/613921.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『異常【アノマリー】』書影",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0005210079/",

    genre: ["翻訳文学", "サスペンス", "社会派文学"],
    mood: ["知的", "不穏", "仕掛け"],
    badges: ["管理人おすすめ", "日本語版あり", "受賞作"],
    awards: ["ゴンクール賞"],
    japanRecognition: [],
    readerReaction: "世界的ベストセラーの受賞作",

    adaptation: "",
    section: ["管理人おすすめ", "受賞作", "新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "殺し屋、歌手、作家、軍人の妻。互いに無関係な乗客を乗せた飛行機が巨大な乱気流に遭遇したことから、不可解な出来事が始まる。",
    recommendedFor: "仕掛けのある知的なサスペンス・受賞作の文学を読みたい人に。",

    curatorPick: true,
    weeklyPick: true,
    weeklyIssue: "2026-07-01",
    addedDate: "2026-07-01",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【管理人メモ】

最近読んだ中でも、抜群に面白かった一冊。ミステリのようでもあり、SFのようでもあり、純文学っぽさまであります。謎が謎を呼ぶ怒涛の展開で、映像的な表現も相まってすさまじい物語の推進力がありました。

結末もよかったです。儚くもあり、ハッとさせられもします。腑に落ちる人もいれば、落ちない人もいるはずですが、いずれにせよ読み終えたあとに考えさせられる余韻が長く残ります。

ジャンルレスなので、純粋に「面白い小説」として楽しめる一作です。`,

    relatedBooks: ["三体", "侍女の物語"],
    links: [],
    originalYear: "2020年",
    editionsJa: [{"format": "単行本", "date": "2022年2月", "cover": true}, {"format": "文庫", "date": "2024年12月", "note": "ハヤカワepi文庫、邦題『異常』"}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "乱気流のあとに始まる、不可解な出来事",
      "awards": [
        "ゴンクール賞"
      ],
      "tags": [
        "仕掛け",
        "知的",
        "不穏"
      ],
      "synopsis": "殺し屋、歌手、作家、軍人の妻。互いに無関係な乗客を乗せた飛行機が、巨大な乱気流に遭遇する。そこから、不可解な出来事が始まる。",
      "highlights": [
        "知的な仕掛けと不穏さをあわせ持つ、ゴンクール賞受賞の話題作です。仕掛けのあるサスペンスを、文学として味わいたい人に向いています。"
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "仏Scenario42（全8話の予定、アントナン・ボードリーが企画）",
          "status": "開発中",
          "dev": true,
          "links": [
            {
              "label": "企画ページ（Scenario42）",
              "url": "https://www.scenario42.fr/en-developpement/l-anomalie/"
            }
          ]
        }
      ]
    },
  },
  {
    id: "kokuya-no-hai",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "極夜の灰",
    titleOriginal: "The Dark That Doesn't Sleep",
    author: "サイモン・モックラー",
    country: "イギリス",

    publisherJa: "東京創元社",
    translator: "冨田ひろみ",
    publicationDateJa: "2024年8月",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784488126117",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/12611.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『極夜の灰』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488126117",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["謎", "北極圏", "陰謀"],
    badges: ["管理人おすすめ", "日本語版あり"],
    awards: [],
    japanRecognition: [],
    readerReaction: "翻訳ミステリーで話題",

    adaptation: "",
    section: ["管理人おすすめ", "新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "1967年、北極圏の極秘基地で起きた火災。唯一の生存者は顔に重傷を負い、記憶を失っていた。精神科医が真相に迫る、謎と陰謀が渦巻く北極ミステリ。",
    recommendedFor: "閉ざされた極限状況の謎解きや、陰謀渦巻くミステリが好きな人に。",

    curatorPick: true,
    weeklyPick: true,
    weeklyIssue: "2026-07-01",
    addedDate: "2026-07-01",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "管理人メモ",
    adminComment: `【管理人メモ】

とにかく、極寒のなかに閉じ込められた密閉空間で「何があったのか?」というプロットが、最後まで生き生きと描かれています。極限状態で人間はどうなるのか、極寒で人間はどうなるのか——それ自体はよくあるテーマですが、本作はそこに様々な謎が散りばめられていて、ひとつずつ読み解きたくなる面白さです。

映像的な描写が濃く、寒さや閉塞感、現場の張りつめた空気までが伝わってきます。閉ざされた場所のミステリとしても、極限状況のサスペンスとしても楽しめる一冊です。ページを追うごとに、その場に立ち会っているような感覚になります。`,

    relatedBooks: ["祖国なき者たちへ", "瞬きすら許さない"],
    links: [],
    originalYear: "2023年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2024年8月", "note": "創元推理文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "北極圏の極秘基地、記憶を失った生存者",
      "tags": [
        "北極圏",
        "陰謀",
        "謎解き"
      ],
      "synopsis": "1967年、北極圏の極秘基地で火災が起きる。唯一の生存者は顔に重傷を負い、記憶を失っていた。精神科医が、その真相に迫っていく。",
      "highlights": [
        "閉ざされた極限状況の謎と、陰謀が渦巻く北極ミステリです。閉じた舞台での謎解きが好きな人に向いています。"
      ]
    },
  },

  {
    id: "ansatsu-no-fuyu",
    primarySection: "受賞作",
    titleJa: "暗殺の冬",
    titleOriginal: "Brinn mig en sol",
    author: "クリストフェル・カールソン",
    country: "スウェーデン",

    publisherJa: "文藝春秋",
    translator: "棚橋志行",
    publicationDateJa: "2026年5月（文春文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784167925147",

    coverJa: "",
    coverJaUrl: "https://b-bunshun.ismcdn.jp/mwimgs/c/e/480/img_cec081fdd50f50ad3af60a4c57c3801a4841269.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『暗殺の冬』書影",
    purchaseUrl: "https://books.bunshun.jp/ud/book/num/9784167925147",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["北欧ミステリー", "警察小説", "重厚"],
    badges: ["日本語版あり", "受賞作", "話題の新刊"],
    awards: ["NYT年間ベストミステリー選出"],
    japanRecognition: [],
    readerReaction: "北欧ミステリーの傑作として話題",

    adaptation: "",
    section: ["新着・注目の翻訳本", "受賞作", "サスペンス・犯罪小説"],

    summary: "1986年、スウェーデン首相暗殺の夜に、寒村で女性が殺された。二世代の刑事と帰郷した作家が、長い年月をまたぐ連続殺人の封印された罪に迫る。",
    recommendedFor: "『殺人者の顔』のような、社会の影を描く骨太な北欧ミステリーが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

北欧ミステリの大傑作です。事件の先が気になってページが進む一方で、文章の美しさに何度も足を止められました。重いものを描いているのに、一文一文は読みやすく、静かに深く沁みてきます。

刑事たちの捜査を追う物語に、故郷へ戻った作家の「私」が入ってくる構成も新鮮でした。「私」が人の話を聞き、過去をたどることで、事件が終わったあともそこで生きてきた人たちの時間が見えてきます。読み終えてからも、じっくり身に沁みる一冊です。`,

    relatedBooks: ["殺人者の顔", "ミレニアム1 ドラゴン・タトゥーの女"],
    links: [{ label: "特集：2026年の海外小説おすすめ10選（第1位で紹介）", url: "best-translated-fiction-2026.html" }],
    originalYear: "2021年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2026年5月", "note": "文春文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "首相暗殺の夜に始まった、三十年越しの罪",
      "awards": [
        {
          "label": "ニューヨーク・タイムズ 年間ベスト・ミステリー",
          "kind": "選出",
          "cardLabel": "NYT年間ベスト・ミステリー選出"
        }
      ],
      "tags": [
        "北欧ミステリ",
        "警察小説",
        "重厚"
      ],
      "synopsis": "1986年の冬、スウェーデン首相が暗殺された夜に、北部の寒村でひとりの女性が殺される。暗殺事件の余波で捜査は十分に行われず、犯人は第二、第三の事件を重ねていく。最初の被害者を救えなかった刑事スヴェンは単身で追い続け、その執念は警官になった息子ヴィダルへと受け継がれる。そして現在、作家の「私」が村に帰郷し、かつてスヴェンの相棒だった老女エヴィと出会う。",
      "highlights": [
        "二世代の刑事と、帰郷した作家。三つの視点と三十年以上の時間が重なり合い、国じゅうを揺るがした事件の陰で見過ごされた犯罪が、少しずつ輪郭を現していきます。",
        "派手な展開に頼らず、社会の翳りと人の業をじっくりと描く。硬質で美しい文体なのに、先が気になって止まりません。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説おすすめ10選",
          "note": "第1位で紹介",
          "url": "best-translated-fiction-2026.html#rank1"
        },
        {
          "label": "北欧ミステリ傑作30選",
          "note": "傑作25選で紹介",
          "url": "nordic-mystery-best-30.html#n-ansatsu-no-fuyu"
        },
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年5月の注目作",
          "url": "translated-fiction-2026.html#b-ansatsu-no-fuyu"
        }
      ],
      "adaptationNotes": [
        {
          "note": "原著 Blaze Me a Sun と続編の映画・テレビ化権を、A+E StudiosとRange Media Partnersが取得",
          "source": "Deadline（2023年1月）",
          "url": "https://deadline.com/2023/01/a-and-e-studios-range-media-acquire-christoffer-carlsson-novel-blaze-me-a-sun-1235221382/"
        }
      ]
    },
  },
  {
    id: "hai-no-o",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "灰の王",
    titleOriginal: "King of Ashes",
    author: "S・A・コスビー",
    country: "アメリカ",

    publisherJa: "ハーパーコリンズ・ジャパン",
    translator: "加賀山卓朗",
    publicationDateJa: "2026年6月",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784302121892",

    coverJa: "",
    coverJaUrl: "https://www.harpercollins.co.jp/upload/save_image/h_h250_l.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『灰の王』書影",
    purchaseUrl: "https://www.harpercollins.co.jp/hc/books/detail/16735",

    genre: ["犯罪小説", "サスペンス"],
    mood: ["ノワール", "バイオレンス", "ページターナー"],
    badges: ["日本語版あり", "受賞作", "話題の新刊"],
    awards: ["CWAイアン・フレミング・スティール・ダガー賞"],
    japanRecognition: ["『このミス』1位作家の最新作"],
    readerReaction: "刊行前から話題",

    adaptation: "",
    section: ["新着・注目の翻訳本", "受賞作", "サスペンス・犯罪小説"],

    summary: "父の事故をきっかけに故郷へ戻った男が、弟の抱えたギャングとのトラブルから、暴力の支配する裏社会へ引きずり込まれていく。『このミス』1位作家によるクライム・ノワール。",
    recommendedFor: "『その女アレックス』のような、緊迫感と暴力の渦巻くクライム小説が好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

最初から最後までハラハラしっぱなしで、締めくくりまで素晴らしかったです。火葬場を営む父が事故に遭い、故郷に戻ったローマンは、犯罪とは縁遠い世界で仕事をしてきた男。その彼が、弟のトラブルをきっかけに、暴力がものをいう世界に引きずり込まれていきます。

面白いのは、ローマンが頭脳でギャングに対抗するうちに、彼自身の危うさが少しずつ表に出てくるところです。家族の間に積もった過去や、暴力が人を支配する怖さには、コスビーらしい重みがあります。そこに展開の速さと、場面の切り替わりの鮮やかさがあって、一気に読まされました。`,

    relatedBooks: ["その女アレックス", "ストーンサークルの殺人"],
    links: [],
    originalYear: "2025年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2026年6月", "note": "ハーパーBOOKS", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "父の事故で帰郷した男を、弟のトラブルが待っていた",
      "awards": [
        {
          "label": "2026年 CWAイアン・フレミング・スティール・ダガー賞（最優秀スリラー賞）",
          "cardLabel": "2026年 CWAスティール・ダガー賞"
        }
      ],
      "tags": [
        "クライム・ノワール",
        "バイオレンス",
        "ページターナー"
      ],
      "synopsis": "投資会社を成功に導いた男が、父の事故をきっかけに故郷へ戻る。弟が抱えていたギャングとのトラブルから、彼は暴力の支配する裏社会へと引きずり込まれていく。",
      "highlights": [
        "アメリカ南部ヴァージニアを舞台に、家族と家業を守ろうとする男を描く南部ノワールです。「ミステリが読みたい！2027年版」海外篇で第4位に選ばれました。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年6月の刊行作",
          "url": "translated-fiction-2026.html#b-king-of-ashes"
        }
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "米FX向け（20th Television・Amblin・Higher Ground、エルギン・ジェームズが開発）",
          "status": "開発中",
          "dev": true,
          "links": [
            {
              "label": "制作情報（Deadline）",
              "url": "https://deadline.com/2026/10/elgin-james-king-of-ashes-tv-series-fx-1237170325/"
            }
          ]
        }
      ]
    },
  },
  {
    id: "antimemetics-division",
    primarySection: "新着・注目の翻訳本",
    titleJa: "反ミーム部門は存在しない",
    titleOriginal: "There Is No Antimemetics Division",
    author: "qntm",
    country: "イギリス",

    publisherJa: "早川書房",
    labelJa: "ハヤカワ文庫SF",
    translator: "鳴庭真人",
    publicationDateJa: "2026年7月",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784150125264",

    coverJa: "",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/12526.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『反ミーム部門は存在しない』書影",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000012526/",

    genre: ["SF", "ホラー"],
    mood: ["SF", "ホラー"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: [],
    readerReaction: "",

    adaptation: "",
    section: ["新着・注目の翻訳本"],

    // カードの紹介文（管理人の原稿。空行で段落を分ける）
    summary: "ガツンとくるSFホラー小説。超常的な存在がこの世界にいる。それらは、どこまでも拡散するミーム性とは逆に、認識しづらく、記憶に残らない「反ミーム」性を持っている。そんな異常な存在「アンノウン」に、秘密組織〈機関〉の反ミーム部門で立ち向かう主人公たちを描いた作品です。\n\n" +
      "あらすじを読んでもよくわからなかったので、逆に興味を持って手に取ってみました。すさまじい超常現象が次々に起こり、人類にとって絶体絶命のピンチからどう勝機を見出すのか。映像的な場面が多く、『X-ファイル』っぽさもあったり、アンノウンが引き起こす超常現象は、〈ジョジョ〉や〈HUNTER×HUNTER〉の「能力」を彷彿とさせたり。想像力をかき立てられて読む手が止まらない、エンタメ感満載の良作です。",
    recommendedFor: "",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-12-13",
    addedDate: "2026-12-13",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

ガツンとくるSFホラー小説。超常的な存在がこの世界にいる。それらは、どこまでも拡散するミーム性とは逆に、認識しづらく、記憶に残らない「反ミーム」性を持っている。そんな異常な存在「アンノウン」に、秘密組織〈機関〉の反ミーム部門で立ち向かう主人公たちを描いた作品です。

あらすじを読んでもよくわからなかったので、逆に興味を持って手に取ってみました。すさまじい超常現象が次々に起こり、人類にとって絶体絶命のピンチからどう勝機を見出すのか。映像的な場面が多く、『X-ファイル』っぽさもあったり、アンノウンが引き起こす超常現象は、〈ジョジョ〉や〈HUNTER×HUNTER〉の「能力」を彷彿とさせたり。想像力をかき立てられて読む手が止まらない、エンタメ感満載の良作です。`,

    relatedBooks: [],
    links: [],
    editionsJa: [{"format": "文庫", "date": "2026年7月15日", "note": "ハヤカワ文庫SF、400ページ", "cover": true}],

    // 作品詳細ページ（新デザイン）用。あらすじ・読みどころは年間ベスト（7位）の掲載文、書誌は早川書房の商品ページ（2026-12-13確認）
    detail: {
      "seoTitle": "『反ミーム部門は存在しない』あらすじ・感想｜qntm｜FICTION RADAR",
      "seoDescription": "qntm『反ミーム部門は存在しない』のあらすじ・読みどころ・ネタバレなしの感想。記憶や記録から自らを消し去る存在「反ミーム」に、秘密組織の反ミーム部門が立ち向かう。「SCP財団」発のSFホラー。日本語版の書誌情報も紹介。",
      "catch": "覚えていられない敵と、忘れ続ける組織",
      "tags": [
        "SF",
        "ホラー"
      ],
      "synopsis": "人の記憶や記録から自らを消し去る、得体の知れない存在「反ミーム」。人類を守るため、その脅威にひそかに立ち向かう秘密組織の部門がある。しかし相手を認識しても、すぐに忘れてしまう。職員たちは、自分が何と戦っていたのかさえ覚えていられない。インターネット上の共同創作「SCP財団」から生まれた物語。",
      "highlights": [
        "「覚えていられない」という設定そのものが、物語の組み立てにまで入り込んでいるのが本作の面白さ。読んでいる側も、登場人物と同じように何かが抜け落ちていく感覚を味わうことになります。SFの発想とホラーの不気味さが混ざり合った、ジャンルの境目にある作品。インターネット発の物語が一冊の長篇として翻訳されたという点でも、今年の翻訳SFの中で異色の存在です。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説おすすめ10選",
          "note": "7位で紹介",
          "url": "best-translated-fiction-2026.html#rank7"
        },
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年7月の刊行作",
          "url": "translated-fiction-2026.html#b-antimemetics-division"
        }
      ]
    },
  },
  {
    id: "kioku-ni-nai-satsujin",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "記憶にない殺人",
    titleOriginal: "Listen for the Lie",
    author: "エイミー・ティンテラ",
    authorOriginal: "Amy Tintera",
    country: "アメリカ",

    publisherJa: "早川書房",
    translator: "服部京子",
    publicationDateJa: "2026年6月",
    formatJa: "新書（ポケット判）",
    translationStatus: "translated",
    isbnJa: "9784150020286",

    coverJa: "",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/212028.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『記憶にない殺人』書影",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000212028/",

    genre: ["ミステリー", "サスペンス"],
    mood: ["犯人当て", "ブラックユーモア", "証言が食い違う"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: [],
    readerReaction: "",

    adaptation: "",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "親友が殺された夜の記憶がないまま、町を去ったルーシー。5年後、事件を取り上げた犯罪ポッドキャストをきっかけに、故郷で真相を確かめ始める。",
    recommendedFor: "",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-12-03",
    addedDate: "2026-12-03",
    isNew: true,

    hasAdminComment: true,
    adminCommentTitle: "読後メモ",
    adminComment: `【読後メモ】

スティーヴン・キングが推薦していたので、手に取ってみました。ルーシーの一人語りはかなり癖が強く、好みは分かれそうです。でも、現在と5年前の彼女の語りに、ポッドキャストで町の人たちが話す内容が挟まると、この語り口がだんだん面白くなってきます。

証言の端々に偏見や決めつけがにじむし、出てくる人たちも一癖ある。こっちが「この人が怪しい」と思うたび、次の話で見立てがひっくり返る。扱っている事件は重いのに、犯人当てそのものはどこか愉快で、妙にページが進む。不思議な味わいのエンタメでした。`,

    relatedBooks: ["眠れるアンナ・O", "ハウスメイド"],
    links: [],
    originalYear: "2024年",
    editionsJa: [{"format": "新書・ポケット判", "date": "2026年6月4日", "note": "ハヤカワ・ミステリ、424ページ", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "seoTitle": "『記憶にない殺人』あらすじ・感想｜エイミー・ティンテラ｜FICTION RADAR",
      "seoDescription": "エイミー・ティンテラ『記憶にない殺人』のあらすじ・読みどころ・ネタバレなしの感想。親友が殺された夜の記憶を失ったルーシーは、5年後、犯罪ポッドキャストをきっかけに事件と向き合う。邦訳の書誌情報と映像化企画も紹介。",
      "catch": "あの夜、私が何をしたのか。町のみんなは知っているつもりだ。",
      "awards": [
        {
          "label": "2025年 エドガー賞 最優秀長篇賞",
          "kind": "候補",
          "cardLabel": "2025年 エドガー賞候補"
        }
      ],
      "tags": [
        "犯人当て",
        "ブラックユーモア",
        "証言が食い違う"
      ],
      "synopsis": "親友のサヴィが殺された夜、ルーシーは血まみれで発見された。事件の記憶がない彼女に疑いの目が向けられ、ルーシーは町を去る。5年後、未解決事件を追う犯罪ポッドキャストが、ふたりの事件を取り上げる。折しも故郷に戻ったルーシーは、あの夜に何が起きたのか、自分でも確かめ始める。",
      "highlights": [
        "現在のルーシーの語りに、5年前の回想とポッドキャストの文字起こしが挟まれる。町の人の証言を読むたび、事件の見え方も、ルーシー自身への印象も変わっていく。証言に混じる噂や思い込みまで手がかりにしながら、誰の話を信じるか考えるのが面白い犯人当てです。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説カタログ",
          "note": "2026年6月の刊行作",
          "url": "translated-fiction-2026.html#b-listen-for-the-lie"
        }
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "Universal（UCP）がテレビシリーズ化に向けて権利をオプション取得（脚色：レイチェル・シュカート）",
          "status": "映像化企画",
          "dev": true,
          "links": [
            {
              "label": "著者の告知（Substack）",
              "url": "https://amytintera.substack.com/p/listen-for-the-lie-now-in-paperback"
            }
          ]
        }
      ],
      "adaptationNotes": [
        {
          "note": "2025年4月27日のL.A. Times Festival of Booksで、著者・シュカートらが登壇したパネルで発表（著者のSubstack 2025-05-06、L.A. Times配信記事 2025-04-27）",
          "source": "AOL（L.A. Times配信）",
          "url": "https://www.aol.com/news/bestselling-mystery-novel-listen-lie-190058924.html"
        },
        {
          "note": "2026年4月時点でPeacock向けに開発中との報道（シュカートのUCP包括契約の記事）。公開・製作開始は未確認",
          "source": "Deadline",
          "url": "https://deadline.com/2026/04/rachel-shukert-deal-ucp-listen-for-the-lie-summer-sisters-1236866713/"
        },
        {
          "note": "エドガー賞2025年最優秀長篇賞ノミネート（受賞はシャーロット・ヴァッセル『The In Crowd』）",
          "source": "MWA",
          "url": "https://mysterywriters.org/2025-edgar-award-nominations/"
        }
      ]
    },
  },
  {
    id: "titan-noir",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "タイタン・ノワール",
    titleOriginal: "Titanium Noir",
    author: "ニック・ハーカウェイ",
    country: "イギリス",

    publisherJa: "早川書房",
    translator: "酒井昭伸",
    publicationDateJa: "2024年12月（ハヤカワ文庫SF）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784150124656",

    coverJa: "",
    coverJaUrl: "https://www.hayakawa-online.co.jp/img/goods/L/12465.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『タイタン・ノワール』書影",
    purchaseUrl: "https://www.hayakawa-online.co.jp/shop/g/g0000012465/",

    genre: ["サスペンス", "ミステリー", "社会派文学"],
    mood: ["SFノワール", "近未来", "ハードボイルド"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: [],
    readerReaction: "ウィリアム・ギブスン絶賛",

    adaptation: "",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説", "社会派・ディストピア"],

    summary: "特別な処置で若返り、巨大化した富裕層「タイタン」。九十代の巨人の死をきっかけに、探偵サウンダーは技術を独占する一族の闇へ踏み込む。",
    recommendedFor: "近未来ディストピアとハードボイルド探偵小説の両方が好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["三体", "1984年"],
    links: [],
    originalYear: "2023年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2024年12月", "note": "ハヤカワ文庫SF", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "若さを買える街で、九十代の巨人が死んだ",
      "tags": [
        "SFノワール",
        "近未来",
        "ハードボイルド"
      ],
      "synopsis": "特別な処置で若返り、巨大化した富裕層「タイタン」。壮年にしか見えない90代の巨人が死んだことをきっかけに、探偵サウンダーは技術を独占する一族の闇へ踏み込んでいく。",
      "highlights": [
        "若返りの技術を独占する富裕層が、文字どおり巨大な存在として街に君臨する。そんな世界で探偵が一人の死を調べていくうちに、技術を握る一族の権力が見えてきます。ひとつの事件から社会の仕組みまでたどれるSFノワールです。"
      ]
    },
  },
  {
    id: "marble-hall",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "マーブル館殺人事件",
    titleOriginal: "Marble Hall Murders",
    author: "アンソニー・ホロヴィッツ",
    country: "イギリス",

    publisherJa: "東京創元社",
    translator: "山田蘭",
    publicationDateJa: "2025年9月（創元推理文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784488265168",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/26516.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『マーブル館殺人事件』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488265168",

    genre: ["ミステリー", "サスペンス"],
    mood: ["本格ミステリ", "作中作", "英国ミステリー"],
    badges: ["日本語版あり", "話題の新刊", "このミス海外編", "映像化原作"],
    awards: [],
    japanRecognition: ["このミステリーがすごい！2026 海外編 上位"],
    readerReaction: "国内でも高評価",

    adaptation: "ドラマ化（2026年、米PBS・英BBCで放送）",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説", "日本で読まれている海外小説", "映像化原作"],

    summary: "編集者スーザン・ライランドと名探偵アティカス・ピュントのシリーズ完結編。作中作と現実の事件が、二重に絡み合う本格ミステリ。",
    recommendedFor: "凝った構成の本格ミステリ、英国ミステリーの読みごたえを求める人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["ストーンサークルの殺人", "その女アレックス"],
    links: [{ label: "特集：2026年の海外小説カタログ（同じ著者の新刊『命取りのエピソード』を掲載）", url: "translated-fiction-2026.html#b-a-deadly-episode" }],
    originalYear: "2025年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2025年9月", "note": "創元推理文庫、上・下。書影は上巻", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "名探偵の原稿を読む編集者が、現実の事件を追う",
      "tags": [
        "本格ミステリ",
        "作中作",
        "英国ミステリ"
      ],
      "synopsis": "編集者スーザン・ライランドが手にするのは、名探偵アティカス・ピュントが登場する新たな原稿。原稿の中で進む殺人事件と、スーザンが現実に直面する事件が、読み進めるうちに絡み合っていく。",
      "highlights": [
        "ピュントが活躍する作中作と、編集者スーザンが追う現実の事件。二つの謎を行き来しながら、原稿のどこに手がかりがあるかを考えるのが、このシリーズの楽しさです。『カササギ殺人事件』『ヨルガオ殺人事件』に続く完結編。"
      ],
      "featuredIn": [
        {
          "label": "【2026年】海外小説カタログ",
          "note": "同じ著者の新刊『命取りのエピソード』を掲載",
          "url": "translated-fiction-2026.html#b-a-deadly-episode"
        }
      ],
      "adaptations": [
        {
          "kind": "ドラマ",
          "title": "Marble Hall Murders",
          "year": "2026年",
          "status": "海外で放送済み（2026年9月、米PBS・英BBC）",
          "links": [
            {
              "label": "番組情報（PBS）",
              "url": "https://www.pbs.org/wgbh/masterpiece/shows/marble-hall-murders/"
            }
          ]
        }
      ],
      "adaptationCard": "ドラマ化｜海外放送済み"
    },
  },
  {
    id: "alperton-angels",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "アルパートンの天使たち",
    titleOriginal: "The Mysterious Case of the Alperton Angels",
    author: "ジャニス・ハレット",
    country: "イギリス",

    publisherJa: "集英社",
    translator: "山田蘭",
    publicationDateJa: "2024年11月（集英社文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784087607949",

    coverJa: "",
    coverJaUrl: "https://dosbg3xlm0x1t.cloudfront.net/images/items/9784087607949/500/9784087607949.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『アルパートンの天使たち』書影",
    purchaseUrl: "https://www.shueisha.co.jp/books/items/contents.html?isbn=978-4-08-760794-9",

    genre: ["犯罪小説", "ミステリー", "サスペンス"],
    mood: ["カルト", "取材録形式", "不穏"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: [],
    readerReaction: "凝った形式で話題",

    adaptation: "",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "18年前、ロンドンで起きたカルト教団《アルパートンの天使》の凄惨な事件。犯罪ノンフィクション作家の取材記録から、隠された真相が少しずつあぶり出されていく。",
    recommendedFor: "書簡・記録形式など、凝った構成のミステリーが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["その女アレックス", "マーブル館殺人事件"],
    links: [],
    originalYear: "2023年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2024年11月", "note": "集英社文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "取材記録から浮かび上がる、カルト事件の真相",
      "tags": [
        "取材録形式",
        "カルト",
        "不穏"
      ],
      "synopsis": "18年前、ロンドンでカルト教団《アルパートンの天使》による凄惨な事件が起きた。犯罪ノンフィクション作家の取材記録を通して、隠された真相が少しずつあぶり出されていく。",
      "highlights": [
        "犯罪ノンフィクション作家が集めた記録を、読者も一緒に読み解いていくミステリーです。記録を突き合わせながら、誰の話をどこまで信じられるかを考える面白さがあります。"
      ],
      "adaptationNotes": [
        {
          "note": "2023年、Birdie Pictures（StudioCanal＝CANAL+グループが出資）が映像化権のオプションを取得",
          "source": "Deadline（2023年3月）",
          "url": "https://deadline.com/2023/03/studiocanal-stake-the-last-kingdom-producer-phil-temple-birdie-pictures-1235275638/"
        }
      ]
    },
  },
  {
    id: "yoake-madeni-dareka-ga",
    primarySection: "サスペンス・犯罪小説",
    titleJa: "夜明けまでに誰かが",
    titleOriginal: "Five Survive",
    author: "ホリー・ジャクソン",
    country: "イギリス",

    publisherJa: "東京創元社",
    translator: "服部京子",
    publicationDateJa: "2025年7月（創元推理文庫）",
    formatJa: "文庫",
    translationStatus: "translated",
    isbnJa: "9784488135096",

    coverJa: "",
    coverJaUrl: "https://www.tsogen.co.jp/img/cover_image_l/13509.jpg",
    coverOriginal: "",
    coverOriginalUrl: "",
    coverAlt: "『夜明けまでに誰かが』書影",
    purchaseUrl: "https://www.tsogen.co.jp/np/isbn/9784488135096",

    genre: ["サスペンス", "ミステリー", "心理スリラー"],
    mood: ["密室", "イッキ読み", "緊迫"],
    badges: ["日本語版あり", "話題の新刊"],
    awards: [],
    japanRecognition: [],
    readerReaction: "『自由研究には向かない殺人』著者の新作",

    adaptation: "",
    section: ["新着・注目の翻訳本", "サスペンス・犯罪小説"],

    summary: "人里離れた場所で、キャンピングカーに閉じ込められた6人。「誰かが秘密を抱えている。命が惜しければ明かせ」と、狙撃者が迫る。",
    recommendedFor: "『ハウスメイド』のような、一気読み必至の密室・心理スリラーが好きな人に。",

    curatorPick: false,
    weeklyPick: true,
    weeklyIssue: "2026-07-08",
    addedDate: "2026-07-08",
    isNew: true,

    hasAdminComment: false,
    adminCommentTitle: "管理人メモ",
    adminComment: "",

    relatedBooks: ["ハウスメイド", "瞬きすら許さない"],
    links: [],
    originalYear: "2022年",
    editionsJa: [{"format": "文庫（日本語版初刊）", "date": "2025年7月", "note": "創元推理文庫", "cover": true}],

    // 作品詳細ページ（新デザイン）用
    detail: {
      "catch": "閉じ込められた6人と、狙撃者の要求",
      "tags": [
        "密室",
        "緊迫",
        "イッキ読み"
      ],
      "synopsis": "人里離れた場所で、キャンピングカーに6人が閉じ込められる。狙撃者は「誰かが秘密を抱えている。命が惜しければ明かせ」と迫る。",
      "highlights": [
        "同じ車内にいる六人のうち、誰が何を隠しているのか。外にいる狙撃者の脅威に加え、車内で互いを疑い始める緊張が、夜明けまで続きます。"
      ]
    },
  },
];

/* =========================================================
   共通ヘルパー
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* 静的HTML化した作品（plans/book-generator/ が book-{id}.html を生成）。
   ここに載せた作品は内部リンクが静的URLになり、旧URL book.html?id={id} からは静的URLへ転送する。
   新しい作品を books に追加したら、ここにも id を足して book-generator を実行する（足すまでは book.html?id= で表示される）。 */
const STATIC_BOOK_IDS = [
  "prophet-song",
  "the-housemaid",
  "where-the-crawdads-sing",
  "santi",
  "the-handmaids-tale",
  "nineteen-eighty-four",
  "millennium-1",
  "alex",
  "silence-of-the-lambs",
  "stone-circle",
  "faceless-killers",
  "wasureta-towa-iwasenai",
  "mabataki-sura-yurusanai",
  "taiwan-manyu",
  "sokoku-naki-monotachi-e",
  "anna-o",
  "anomaly",
  "kokuya-no-hai",
  "ansatsu-no-fuyu",
  "hai-no-o",
  "titan-noir",
  "marble-hall",
  "alperton-angels",
  "yoake-madeni-dareka-ga",
  "kioku-ni-nai-satsujin",
  "antimemetics-division",
];

/* 作品詳細ページのURL（相対） */
function bookUrl(id) {
  return STATIC_BOOK_IDS.includes(id) ? `book-${id}.html` : `book.html?id=${encodeURIComponent(id)}`;
}

const CURATOR_KEY = "__curator"; // 「管理人おすすめ」絞り込み用の擬似セクションID

/* カテゴリページ定義（category.html?cat=<key> で固有URL）。
   データは books 一元管理。各カテゴリは sectionId で books から抽出する。 */
const CATEGORIES = {
  "new":         { page: "books-new.html", sectionId: "新着・注目の翻訳本",     h1: "新着・注目の翻訳本", title: "新着・注目の翻訳本｜FICTION RADAR", desc: "いま話題の翻訳本や、いまあらためて注目したい海外小説をピックアップ。FICTION RADARの新着・注目カテゴリ。" },
  "awards":      { page: "books-awards.html", sectionId: "受賞作", h1: "受賞作品",             title: "受賞作｜FICTION RADAR",             desc: "ブッカー賞、ダガー賞など、海外文学賞・ミステリー賞の受賞作を日本語で読めるガイド。" },
  "adaptations": { page: "books-adaptations.html", sectionId: "映像化原作", h1: "映像化作品",         title: "映像化原作｜FICTION RADAR",         desc: "ドラマ化・映画化された海外小説の原作を紹介する翻訳小説ガイド。" },
  "suspense":    { sectionId: "サスペンス・犯罪小説",   h1: "サスペンス・犯罪小説", title: "サスペンス小説｜FICTION RADAR",     desc: "サスペンス・犯罪小説・心理スリラーの海外作品を日本語で読めるガイド。" },
  "dystopia":    { sectionId: "社会派・ディストピア",   h1: "社会派・ディストピア", title: "社会派・ディストピア小説｜FICTION RADAR", desc: "社会派文学・ディストピア小説の海外作品を紹介する翻訳小説ガイド。" },
  "classics":    { sectionId: "名作・定番",             h1: "名作・定番",         title: "名作・定番｜FICTION RADAR",         desc: "いつ読んでも色あせない海外小説の名作・定番を紹介する翻訳小説ガイド。" },
  "popular":     { sectionId: "日本で読まれている海外小説", h1: "日本で読まれている海外小説", title: "日本で読まれている海外小説｜FICTION RADAR", desc: "国内でも広く読まれている海外小説を紹介する翻訳小説ガイド。" },
  // hidden: true … ページは残すが導線（TOPのカテゴリ一覧）に出さない。実在作品を掲載したら外す
  "wishlist":    { sectionId: "翻訳待ちウォッチ",       h1: "翻訳待ちウォッチ",   title: "翻訳待ちウォッチ｜FICTION RADAR",   desc: "まだ日本語版が出ていない、翻訳が待たれる海外小説をウォッチ。", hidden: true },
  "recommend":   { sectionId: "管理人おすすめ",         h1: "管理人おすすめ",     title: "管理人おすすめ｜FICTION RADAR",     desc: "サイト管理人が実際に読んで推したい海外小説を紹介。" },
};

/* "2026-06-15" → "2026.06.15" */
function formatDot(d) {
  if (!d) return "";
  return String(d).replaceAll("-", ".");
}

/* addedDate が NEW_DAYS 以内、または isNew=true なら NEW 扱い */
function isNewBook(book) {
  if (book.isNew === true) return true;
  if (!book.addedDate) return false;
  const added = new Date(book.addedDate);
  const base = new Date(siteLastUpdated || Date.now());
  if (isNaN(added) || isNaN(base)) return false;
  const diffDays = (base - added) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= NEW_DAYS;
}

/* 表示用バッジ配列（明示バッジ + 自動付与の NEW / 管理人おすすめ） */
function displayBadges(book) {
  const list = [...(book.badges || [])];
  if (book.curatorPick && !list.includes("管理人おすすめ")) list.unshift("管理人おすすめ");
  if (isNewBook(book) && !list.includes("NEW")) list.unshift("NEW");
  return list;
}

function badgeHtml(label) {
  const cls = BADGE_CLASS[label] || "badge--default";
  return `<span class="badge ${cls}">${label}</span>`;
}

/* ［廃止］NDLサーチ書影APIは2026年3月31日で終了したため使用しません。
   参考までに関数だけ残しています（呼び出していません）。
   function ndlThumb(isbn) {
     return isbn ? `https://ndlsearch.ndl.go.jp/thumbnail/${encodeURIComponent(isbn)}.jpg` : "";
   }
*/

/* 書影の候補を優先度順に返す。
   各要素は「画像URL文字列」または「"gb:{isbn}"（Google Books API取得トークン）」。
   優先順位：
     1. coverJa         ローカル画像
     2. coverJaUrl      手入力の外部画像URL
     3. Google Books    isbnJa から取得（"gb:" トークン）
     4. coverOriginal
     5. coverOriginalUrl
     6. （尽きたら No Image）
   ※ NDLサーチ書影API（旧3番）はサービス終了のため除外。
   翻訳待ち等で coverJa/isbnJa が空なら、原書版が先頭に来る。 */
function coverCandidates(book) {
  const isbn = String(book.isbnJa || "").replace(/[-\s]/g, "");
  return [
    book.coverJa,
    book.coverJaUrl,
    isbn ? "gb:" + isbn : "",
    book.coverOriginal,
    book.coverOriginalUrl,
  ].filter(Boolean);
}

/* 最初に表示する書影src（gbトークンは初期srcには来ない設計） */
function coverSrc(book) {
  const c = coverCandidates(book);
  const first = c.find((x) => !String(x).startsWith("gb:"));
  return first || "";
}

/* 商品ページURL（purchaseUrl 優先、なければ links[0]） */
function productUrl(book) {
  if (book.purchaseUrl) return book.purchaseUrl;
  if (book.links && book.links.length && book.links[0] && book.links[0].url) return book.links[0].url;
  return "";
}

/* Google Books API から書影サムネイルURLを取得（http→httpsに正規化） */
function fetchGoogleBooksThumb(isbn) {
  const api = `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(isbn)}`;
  return fetch(api)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || !d.items || !d.items.length) return "";
      const il = (d.items[0].volumeInfo || {}).imageLinks || {};
      let u = il.thumbnail || il.smallThumbnail || "";
      return u ? u.replace(/^http:/, "https:") : "";
    })
    .catch(() => "");
}
if (typeof window !== "undefined") window.fetchGoogleBooksThumb = fetchGoogleBooksThumb;

/* 読み込み失敗時に次の候補へ。"gb:" トークンは Google Books を非同期取得し、
   取得できれば差し替え、ダメなら次へ。候補が尽きたらプレースホルダー表示。
   inline onerror から呼ぶためグローバル関数として定義。 */
function coverFallback(img) {
  let fb = [];
  try { fb = JSON.parse(img.getAttribute("data-fallbacks") || "[]"); } catch (e) {}
  if (!fb.length) { img.classList.add("is-missing"); return; }
  const next = fb.shift();
  img.setAttribute("data-fallbacks", JSON.stringify(fb));
  if (typeof next === "string" && next.startsWith("gb:")) {
    fetchGoogleBooksThumb(next.slice(3)).then((url) => {
      if (url) { img.src = url; } else { coverFallback(img); }
    }).catch(() => coverFallback(img));
  } else {
    img.src = next;
  }
}
if (typeof window !== "undefined") window.coverFallback = coverFallback;

/* 描画後、各書影imgの先頭候補を読み込み開始する（URLでもgbトークンでも対応）。 */
function initCovers(scope) {
  const ctx = scope || document;
  $$(".cover__img[data-fallbacks]", ctx).forEach((img) => {
    if (img.getAttribute("data-cover-started")) return;
    img.setAttribute("data-cover-started", "1");
    coverFallback(img); // 先頭候補を読み込む（失敗時は onerror で次へ）
  });
}

/* HTML属性に安全に埋め込むためのエスケープ */
function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* 書影HTML（画像未設定・読み込み失敗でもプレースホルダーが出る）
   linkUrl を渡すと書影クリックで商品ページ等へ遷移（別タブ）。 */
function coverHtml(book, sizeClass = "", linkUrl = "") {
  const cand = coverCandidates(book);
  const alt = book.coverAlt || (book.titleJa || book.titleOriginal || "") + " 書影";
  // 候補すべてを data-fallbacks に入れておき、描画後に initCovers() が
  // 先頭から順に読み込む。これにより coverJaUrl があれば必ずそれを読み込み、
  // 「候補がGoogle Booksトークンだけ」でも取得できる。
  // JSON はHTMLエスケープして二重引用符属性に安全に埋め込む（getAttribute時に復号される）。
  const fb = escapeHtml(JSON.stringify(cand));
  const img = cand.length
    ? `<img class="cover__img" alt="${escapeHtml(alt)}" loading="lazy" data-fallbacks="${fb}" onerror="coverFallback(this)">`
    : "";
  const inner = `
    <div class="cover ${sizeClass}">
      ${img}
      <div class="cover__ph" aria-hidden="true">
        <span class="cover__ph-icon">📖</span>
        <span class="cover__ph-text">No Image</span>
      </div>
    </div>`;
  if (linkUrl) {
    return `<a class="cover-link" href="${linkUrl}" target="_blank" rel="noopener" title="商品ページを開く">${inner}</a>`;
  }
  return inner;
}

/* カード上の出版元・翻訳者の簡潔表示 */
function briefPublisher(book) {
  if (book.translationStatus !== "translated") return "";
  const parts = [];
  if (book.publisherJa) parts.push(book.publisherJa);
  if (book.translator) parts.push(`翻訳：${book.translator}`);
  return parts.join("｜");
}

/* 著者｜原題 のサブ表示 */
function subLine(book) {
  const hasJa = book.translationStatus === "translated" && book.titleJa;
  let sub = book.author || "";
  if (book.titleOriginal && hasJa) sub += `｜原題：${book.titleOriginal}`;
  return sub;
}

function mainTitle(book) {
  const hasJa = book.translationStatus === "translated" && book.titleJa;
  return hasJa ? book.titleJa : (book.titleOriginal || "（タイトル未定）");
}

/* =========================================================
   一覧ページ（index.html）
   ========================================================= */
const TOP_CATALOG_STEP = 9; // TOPカタログの初期表示件数＝「もっと作品を見る」1回で追加する件数

const TOP_FEATURED_COUNT = 10; // TOP「注目の海外小説」に出す作品数（作品データの追加日の新しい順。2026-12-13 9→10）
const state = { query: "", genre: "all", activeSection: "all", topCount: TOP_CATALOG_STEP };

/* 作品カード（一覧・TOP・カテゴリ共通。2026-12 作品詳細ページに合わせて整理）
   書影 → 刊行年月（今年刊行の作品だけ）→ 作品名 → 著者 → 受賞・選出・映像化 → 手がかりタグ（最大3）→ 紹介 → 詳しく見る
   受賞・選出・映像化・タグは作品詳細と同じ book.detail から取る（awards[].cardLabel / adaptationCard で一覧用の短い表記）。
   旧バッジ（badges）・section・genre はカードに出さないが、絞り込み・カテゴリ判定・検索に使うので作品データには残す */
const CARD_AWARDS_MAX = 2;
const CARD_TAGS_MAX = 3;

function cardHonors(book) {
  const d = book.detail || {};
  const out = (d.awards || []).slice(0, CARD_AWARDS_MAX).map((a) => {
    if (typeof a === "string") return a;
    if (a.cardLabel) return a.cardLabel;
    const kind = a.kind || "受賞";
    return kind.startsWith("受賞") ? a.label : `${a.label}${kind}`;
  });
  let ad = d.adaptationCard || "";
  if (!ad && d.adaptations && d.adaptations.length) {
    const done = d.adaptations.filter((r) => !r.dev);
    if (done.length) {
      const film = done.some((r) => r.kind === "映画"), drama = done.some((r) => /ドラマ/.test(r.kind));
      ad = film && drama ? "映画・ドラマ化" : film ? "映画化" : "ドラマ化";
    } else {
      ad = "映像化企画中";
    }
  }
  if (ad) out.push(ad);
  return out;
}

/* 今年刊行の作品だけ「2026年5月刊」を出す（確認済みの日本語版刊行年月から） */
function cardPubLabel(book) {
  const m = String(book.publicationDateJa || "").match(/^(\d{4})年(\d{1,2})月/);
  if (!m) return "";
  return Number(m[1]) === new Date().getFullYear() ? `${m[1]}年${m[2]}月刊` : "";
}

function cardHtml(book) {
  const title = mainTitle(book);
  const d = book.detail || {};
  const honors = cardHonors(book).map((h) => `<li>${escapeHtml(h)}</li>`).join("");
  const tags = (d.tags || []).slice(0, CARD_TAGS_MAX).map((t) => `<li>${escapeHtml(t)}</li>`).join("");
  const pub = cardPubLabel(book);
  return `
  <a class="card card--v2" href="${bookUrl(book.id)}">
    ${coverHtml(book, "cover--card")}
    <div class="card__body">
      ${pub ? `<p class="card__date">${pub}</p>` : ""}
      <h3 class="card__title">${escapeHtml(title)}</h3>
      <p class="card__author">${escapeHtml(book.author || "")}</p>
      ${honors ? `<ul class="card__honors">${honors}</ul>` : ""}
      ${tags ? `<ul class="card__tags">${tags}</ul>` : ""}
      ${String(book.summary || "").split("\n\n").map((p) => `<p class="card__summary">${escapeHtml(p)}</p>`).join("")}
      <span class="card__more">詳しく見る →</span>
    </div>
  </a>`;
}

function applyFilters(list) {
  const filtered = list.filter((b) => {
    if (state.genre !== "all" && !b.genre.includes(state.genre)) return false;
    if (state.query) {
      const hay = (b.titleJa + " " + b.titleOriginal + " " + b.author + " " + b.genre.join(" ") + " " + b.summary).toLowerCase();
      if (!hay.includes(state.query.toLowerCase())) return false;
    }
    return true;
  });
  // 追加日の新しい順に並べ替え（新しく追加した作品を各ジャンルの先頭＝PC左端／SP最上部に）
  return filtered.sort((a, b) => {
    const da = new Date(a.addedDate || 0).getTime();
    const db = new Date(b.addedDate || 0).getTime();
    return db - da;
  });
}

/* TOP初期表示用：その作品を1箇所だけ出すためのセクション。
   primarySection 未設定なら section[0] を使う。 */
function primaryOf(book) {
  return book.primarySection || (book.section && book.section[0]) || "";
}

function booksForSection(sec) {
  let base;
  if (sec.weekly) {
    // 「新着・注目の翻訳本」は weeklyPick:true を優先表示（無ければ section 所属でフォールバック）
    base = books.filter((b) => b.weeklyPick === true);
    if (base.length === 0) base = books.filter((b) => b.section.includes(sec.id));
  } else {
    base = books.filter((b) => b.section.includes(sec.id));
  }
  return applyFilters(base);
}

/* カテゴリの作品リスト（TOP・一覧で共通利用）。
   同じデータソース＋同じソート（applyFilters＝更新日の新しい順）を使うため、
   TOPと一覧ページで並び順が完全に一致する。
   ・管理人おすすめ … curatorPick:true
   ・新着・注目の翻訳本（weekly） … weeklyPick:true
   ・その他 … section 所属 */
function categoryList(sec) {
  if (!sec) return [];
  if (sec.id === "管理人おすすめ") return applyFilters(books.filter((b) => b.curatorPick === true));
  return booksForSection(sec);
}

const TOP_CATEGORY_LIMIT = 3; // TOP初期表示で各カテゴリに出す件数

function renderIndex() {
  const root = $("#sections");
  if (!root) return;
  root.innerHTML = "";
  // TOPでは見出し（#catalog-title）と検索欄が固定HTML。見出しの文言だけ差し替え、カード部分を描画する
  const headTitle = $("#catalog-title"), headNote = $("#catalog-note");
  const setHead = (label, note) => {
    if (!headTitle) return false;
    headTitle.textContent = label;
    if (headNote) headNote.textContent = note;
    return true;
  };


  // ---- 単一カテゴリ表示（ナビ／「すべて見る」）----
  if (state.activeSection !== "all") {
    let label, note = "", list, feature = false;
    if (state.activeSection === CURATOR_KEY) {
      label = "サイト管理人おすすめ";
      note = "管理人が推したい作品。";
      list = applyFilters(books.filter((b) => b.curatorPick === true));
    } else {
      const sec = SECTIONS.find((s) => s.id === state.activeSection);
      if (!sec) { initCovers(root); return; }
      label = sec.label;
      note = (sec.weekly ? `${formatDot(siteLastUpdated)} 更新｜` : "") + sec.note;
      list = categoryList(sec);
      feature = sec.weekly;
    }
    if (list.length && setHead(label, note)) {
      root.innerHTML = `<div class="cards ${feature ? "cards--feature" : ""}">${list.map(cardHtml).join("")}</div>`;
    } else if (list.length) {
      root.insertAdjacentHTML("beforeend", sectionBlock(label, note, list, feature));
    } else {
      setHead(label, note);
      root.innerHTML = `<p class="empty empty--big">条件に合う作品が見つかりませんでした。検索ワードや絞り込みを変えてみてください。</p>`;
    }
    initCovers(root);
    return;
  }

  // ---- TOP初期表示：カタログ型（ジャンル分けせず1つの一覧・重複なし）----
  // 全作品を更新日の新しい順に、各作品1回だけ表示。まず12件、「もっと見る」で全件。
  // カテゴリは棚ではなくカード上のタグ＋一覧ページへの導線として扱う。
  const catalog = applyFilters(books.filter((b) => b.translationStatus === "translated"));
  // TOP：注目の海外小説は TOP_FEATURED_COUNT（10）作品だけ。検索・絞り込み・追加表示は作品一覧ページ（books.html）に任せる。
  // 「すべての作品を見る」リンクは index.html の固定HTML
  if (setHead("注目の海外小説", "いま話題の翻訳本や、いまあらためて注目したい海外小説を紹介します。")) {
    root.innerHTML = `<div class="cards">${catalog.slice(0, TOP_FEATURED_COUNT).map(cardHtml).join("")}</div>`;
    initCovers(root);
    return;
  }
  // 検索・絞り込み中も同じく topCount 件ずつ（初期12件、「もっと作品を見る」で＋12件ずつ）。
  // 条件を変えたら setupIndexControls 側で topCount を12件に戻す
  const limit = state.topCount;
  const list = catalog.slice(0, limit);
  const hasMore = catalog.length > list.length;

  const cards = list.map(cardHtml).join("") || `<p class="empty">条件に合う作品が見つかりませんでした。検索ワードや絞り込みを変えてみてください。</p>`;
  const moreBtn = hasMore
    ? `<div class="top-more"><button type="button" class="top-more__btn" id="top-more-btn">もっと作品を見る（あと${catalog.length - list.length}件）</button></div>`
    : "";

  // カテゴリページへの導線（固有URL）
  const catItems = Object.keys(CATEGORIES)
    .filter((key) => !CATEGORIES[key].hidden)
    .map((key) => `<a class="cat-link" href="${CATEGORIES[key].page || "category.html?cat=" + key}">${escapeHtml(CATEGORIES[key].h1)}</a>`)
    .join("");
  const catNav = `<nav class="cat-nav" aria-label="カテゴリから探す"><span class="cat-nav__label">カテゴリから探す：</span>${catItems}</nav>`;

  if (setHead("注目の海外小説", "いま話題の翻訳本や、いまあらためて注目したい海外小説を紹介します。")) {
    // 試作：カテゴリ導線はTOPの「カテゴリから探す」セクション（固定HTML）へ移動
    root.innerHTML = `<div class="cards">${cards}</div>${moreBtn}`;
  } else {
    root.innerHTML = `
    <section class="section">
      <div class="section__head">
        <h2 class="section__title">作品一覧</h2>
        <p class="section__note">いま話題の翻訳本や、いまあらためて注目したい海外小説を紹介します。</p>
      </div>
      <div class="cards">${cards}</div>
      ${moreBtn}
      ${catNav}
    </section>`;
  }

  const moreEl = $("#top-more-btn");
  if (moreEl) moreEl.addEventListener("click", () => {
    const shown = list.length;
    state.topCount += TOP_CATALOG_STEP;
    renderIndex();
    // 追加された最初の作品へキーボード操作の位置を移す（ボタンが消えても迷わないように）
    const next = root.querySelectorAll(".cards .card")[shown];
    if (next) next.focus({ preventScroll: true });
  });

  initCovers(root);
}

function sectionBlock(label, note, list, feature, moreTarget, moreLabel) {
  let cards = list.map(cardHtml).join("") || `<p class="empty">該当する作品はまだありません。</p>`;
  // moreTarget を渡すと、カード一覧の最後に「もっと見るカード」を追加
  if (moreTarget) {
    cards += `
      <a class="more-card" href="#sections" data-more="${escapeHtml(moreTarget)}">
        <span class="more-card__radar" aria-hidden="true"></span>
        <span class="more-card__title">${escapeHtml(moreLabel || label)}をもっと見る</span>
        <span class="more-card__sub">このカテゴリの作品をもっと探す</span>
        <span class="more-card__cta">すべて見る →</span>
      </a>`;
  }
  return `
    <section class="section">
      <div class="section__head">
        <h2 class="section__title">${label}</h2>
        <p class="section__note">${note}</p>
      </div>
      <div class="cards ${feature ? "cards--feature" : ""}">${cards}</div>
    </section>`;
}

function setupIndexControls() {
  const search = $("#search");
  if (search) {
    search.addEventListener("input", (e) => { state.query = e.target.value.trim(); state.topCount = TOP_CATALOG_STEP; renderIndex(); });
  }

  const genreSel = $("#genre-filter");
  if (genreSel) {
    [...new Set(books.flatMap((b) => b.genre))].sort().forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g; opt.textContent = g;
      genreSel.appendChild(opt);
    });
    genreSel.addEventListener("change", (e) => { state.genre = e.target.value; state.topCount = TOP_CATALOG_STEP; renderIndex(); });
  }

  // 指定セクションへ切り替え（ナビ・「すべて見る →」共通）
  function activateSection(target) {
    state.activeSection = target;
    $$("[data-section]").forEach((n) =>
      n.classList.toggle("is-active", n.getAttribute("data-section") === target));
    renderIndex();
    const sectionsEl = $("#catalog") || $("#sections");
    const top = (sectionsEl ? sectionsEl.offsetTop : 0) - 80;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    const nav = $("#main-nav");
    if (nav) nav.classList.remove("is-open");
  }

  $$("[data-section]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      activateSection(a.getAttribute("data-section"));
    });
  });

  // 「すべて見る →」リンク（動的生成のためイベント委譲）
  const sectionsRoot = $("#sections");
  if (sectionsRoot) {
    sectionsRoot.addEventListener("click", (e) => {
      const link = e.target.closest("[data-more]");
      if (!link) return;
      e.preventDefault();
      activateSection(link.getAttribute("data-more"));
    });
  }

  const reset = $("#show-all");
  if (reset) {
    reset.addEventListener("click", (e) => {
      e.preventDefault();
      state.activeSection = "all"; state.query = ""; state.genre = "all"; state.topCount = TOP_CATALOG_STEP;
      if (search) search.value = "";
      if (genreSel) genreSel.value = "all";
      $$("[data-section]").forEach((n) => n.classList.remove("is-active"));
      renderIndex();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ハンバーガーメニューの開閉は共通の menu.js で行う
}

/* =========================================================
   詳細ページ（book.html）
   ========================================================= */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* meta[name="description"] を更新（無ければ作成） */
function setMetaDescription(text) {
  let m = document.querySelector('meta[name="description"]');
  if (!m) {
    m = document.createElement("meta");
    m.setAttribute("name", "description");
    (document.head || document.getElementsByTagName("head")[0]).appendChild(m);
  }
  m.setAttribute("content", text);
}

/* 作品ごとの meta description を生成（80〜120字目安・事実のみ） */
function buildDescription(book, title) {
  // 新デザインのページは、表示している内容（受賞歴・キャッチ・各セクション）に合わせた説明文
  if (typeof DETAIL_V2_IDS !== "undefined" && DETAIL_V2_IDS.includes(book.id) && book.detail) {
    const d = book.detail;
    if (d.seoDescription) return d.seoDescription; // 管理人が指定した説明文があればそれを使う
    const by = [book.author, book.translator ? `${book.translator} 訳` : ""].filter(Boolean).join("／");
    const parts = [];
    if (d.awards && d.awards.length) {
      const a = d.awards[0], label = (typeof a === "string" ? a : a.label).replace(/\s+/g, ""), kind = typeof a === "string" ? "受賞" : (a.kind || "受賞");
      const co = label.match(/^(.*)（共同受賞）$/);
      parts.push(co ? `${co[1]}共同受賞作。` : kind.startsWith("受賞") ? `${label}受賞作${kind.slice(2)}。` : kind.endsWith("受賞") ? `${label}${kind}作。` : `${label}に${kind}。`);
    }
    if (d.catch) parts.push(`${d.catch}。`);
    const ac = splitAdminComment(book);
    const secs = ["あらすじ", "読みどころ", "登場人物", "読後メモ", "書誌情報"]
      .filter((x, i) => [d.synopsis, d.highlights && d.highlights.length, ac.characters.length, ac.memo.length, true][i]);
    return `『${title}』（${by}）の${secs.join("・")}。${parts.join("")}`;
  }
  const author = book.author ? `${book.author}による` : "";
  const award = (book.awards && book.awards.length) ? `${book.awards[0]}受賞作` : "作品";
  return `『${title}』の作品情報、登場人物リスト、管理人メモを紹介。${author}${award}を、日本語で読むための海外小説ガイド。`;
}

/* ===== SEO（canonical / OGP / Twitter / JSON-LD）===== */
const SITE_BASE = "https://raftuff.github.io/fiction-radar/";

/* OGP/Twitter用の画像URL（書影があればそれ、なければメインビジュアル） */
function ogImageFor(book) {
  const c = coverCandidates(book).find((x) => !String(x).startsWith("gb:")) || "";
  if (!c) return SITE_BASE + "assets/images/main-visual.png";
  if (/^https?:/i.test(c)) return c;
  return SITE_BASE + String(c).replace(/^\//, "");
}

function setAttrBySel(sel, attr, val) {
  const el = document.querySelector(sel);
  if (el) el.setAttribute(attr, val);
}

/* 詳細ページの canonical / OGP / Twitter / JSON-LD を作品に合わせて更新 */
function updateDetailSeo(book, title, desc) {
  const fullTitle = `${title}｜FICTION RADAR`;
  const url = SITE_BASE + bookUrl(book.id);
  const img = ogImageFor(book);
  setAttrBySel("#seo-canonical", "href", url);
  setAttrBySel("#seo-og-title", "content", fullTitle);
  setAttrBySel("#seo-og-desc", "content", desc);
  setAttrBySel("#seo-og-url", "content", url);
  setAttrBySel("#seo-og-image", "content", img);
  setAttrBySel("#seo-tw-title", "content", fullTitle);
  setAttrBySel("#seo-tw-desc", "content", desc);
  setAttrBySel("#seo-tw-image", "content", img);

  const data = bookLd(book, title, desc);

  let s = document.getElementById("ld-book");
  if (!s) {
    s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "ld-book";
    (document.head || document.getElementsByTagName("head")[0]).appendChild(s);
  }
  s.textContent = JSON.stringify(data);
}

/* 詳細ページの JSON-LD（Book）。静的HTML生成でも使う */
function bookLd(book, title, desc) {
  const url = SITE_BASE + bookUrl(book.id);
  const img = ogImageFor(book);
  const data = {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": title,
    "url": url,
    "image": img,
    "inLanguage": "ja",
    "description": desc,
  };
  if (book.author) data.author = { "@type": "Person", "name": book.author };
  if (book.publisherJa) data.publisher = { "@type": "Organization", "name": book.publisherJa };
  if (book.genre && book.genre.length) data.genre = book.genre;
  if (book.awards && book.awards.length) data.award = book.awards;
  return data;
}

function detailRow(label, value) {
  if (!value) return "";
  return `<div class="d-row"><dt>${label}</dt><dd>${value}</dd></div>`;
}

/* adminComment を構造化HTMLに変換する。
   - 「【○○】」の行は見出しとして <h2>○○</h2>（角括弧は表示しない）
   - 登場人物セクションでは「名前：」で始まるブロックを <h3>名前</h3>＋<p>説明</p> に
   - それ以外（管理人メモ等）は段落ごとに <p> に
   ※ adminComment の文章内容自体は変更しない（表示構造のみ整える）。 */
function renderAdminComment(book) {
  const raw = String(book.adminComment || "");
  const blocks = raw.split(/\n\s*\n/);          // 空行で段落・項目を分割
  const hasHeadings = /^\s*【.+?】\s*$/m.test(raw);
  let inner = "";
  let mode = "memo";

  if (!hasHeadings) {
    // 見出しが無い場合：adminCommentTitle を H2 にして本文を段落表示
    inner += `<h2 class="d-h2">${escapeHtml(book.adminCommentTitle || "管理人メモ")}</h2>`;
    blocks.forEach((blk) => {
      const t = blk.trim();
      if (t) inner += `<p class="admin-p">${escapeHtml(t).replace(/\n/g, "<br>")}</p>`;
    });
    return `<section class="d-section d-admin admin-note">${inner}</section>`;
  }

  blocks.forEach((blk) => {
    const block = blk.trim();
    if (!block) return;

    const head = block.match(/^【(.+?)】$/);
    if (head) {
      const title = head[1];
      mode = title.indexOf("登場人物") >= 0 ? "chars" : "memo";
      inner += `<h2 class="d-h2">${escapeHtml(title)}</h2>`;
      return;
    }

    if (mode === "chars") {
      const nl = block.indexOf("\n");
      const first = (nl >= 0 ? block.slice(0, nl) : block).trim();
      const rest = (nl >= 0 ? block.slice(nl + 1) : "").trim();
      if (/[：:]$/.test(first)) {                // 「名前：」を人物見出しとして検出
        const name = first.replace(/[：:]\s*$/, "").trim();
        const desc = escapeHtml(rest).replace(/\n/g, "<br>");
        inner += `<div class="character-item">` +
                 `<h3 class="character-name">${escapeHtml(name)}</h3>` +
                 (desc ? `<p>${desc}</p>` : "") +
                 `</div>`;
        return;
      }
    }
    inner += `<p class="admin-p">${escapeHtml(block).replace(/\n/g, "<br>")}</p>`;
  });

  return `<section class="d-section d-admin admin-note">${inner}</section>`;
}

function renderDetail() {
  const root = $("#book-detail");
  if (!root) return;

  // 静的HTML（book-{id}.html）：本文は生成済みなので書影の読み込みだけ行う
  if (root.getAttribute("data-book-id")) {
    initCovers(root);
    return;
  }

  const id = getParam("id");
  // 静的HTML化済みの作品は旧URLから静的URLへ転送
  if (id && STATIC_BOOK_IDS.includes(id)) {
    window.location.replace(bookUrl(id));
    return;
  }
  const book = books.find((b) => b.id === id);

  if (!book) {
    root.innerHTML = `
      <p class="empty empty--big">作品が見つかりませんでした。<br>
      <a class="back-link" href="books.html">← 作品一覧に戻る</a></p>`;
    document.title = "作品が見つかりません｜FICTION RADAR";
    return;
  }

  const title = mainTitle(book);
  const desc = buildDescription(book, title);
  document.title = `${title}｜FICTION RADAR`;
  setMetaDescription(desc);
  updateDetailSeo(book, title, desc);

  root.innerHTML = detailHtml(book);
  initCovers(root);
}

/* =========================================================
   作品詳細ページ（新デザイン・2026-12 試作）
   書影・作品名 → キャッチ → あらすじ → 読みどころ → 映像化 → 登場人物 → 読後メモ
   → 書誌情報 → この本を紹介した特集 → 次に読むなら
   DETAIL_V2_IDS に入れた作品だけ新デザインで出す（他の作品は従来の detailHtml のまま）。
   原稿は book.detail（catch / awards / tags / synopsis / highlights / adaptations / featuredIn）。
   adaptationNotes は表示しない管理用（映像化権の取得など。公開・製作進行を確認できたら adaptations へ移す）。
   登場人物・読後メモは既存の adminComment（【登場人物…】【…メモ】の見出しで区切った原稿）から取り出す。
   どの項目も、原稿がない場合はセクションごと出さない。
   ========================================================= */
const DETAIL_V2_IDS = STATIC_BOOK_IDS; // 全作品（2026-12-02 展開）

/* 国・地域名 → 国旗の絵文字（ISO 3166-1 の2文字コードから組み立てる）。一覧にない国は国旗なしで国名だけ */
const COUNTRY_CODES = {
  "アイルランド": "IE", "アメリカ": "US", "イギリス": "GB", "カナダ": "CA", "スウェーデン": "SE", "フランス": "FR",
  "中国": "CN", "台湾": "TW", "韓国": "KR", "ドイツ": "DE", "イタリア": "IT", "スペイン": "ES", "ポルトガル": "PT",
  "オランダ": "NL", "ベルギー": "BE", "スイス": "CH", "オーストリア": "AT", "ポーランド": "PL", "チェコ": "CZ",
  "ノルウェー": "NO", "デンマーク": "DK", "フィンランド": "FI", "アイスランド": "IS", "ロシア": "RU", "イスラエル": "IL",
  "オーストラリア": "AU", "ニュージーランド": "NZ", "メキシコ": "MX", "アルゼンチン": "AR", "チリ": "CL", "ブラジル": "BR",
  "コロンビア": "CO", "インド": "IN", "南アフリカ": "ZA", "ナイジェリア": "NG",
};
function countryFlag(country) {
  const code = COUNTRY_CODES[country];
  return code ? String.fromCodePoint(...[...code].map((c) => 0x1F1E6 + c.charCodeAt(0) - 65)) : "";
}

/* adminComment を「登場人物」と「読後メモ」に分ける */
function splitAdminComment(book) {
  const out = { characters: [], memo: [] };
  if (!book.hasAdminComment || !book.adminComment) return out;
  let mode = "memo";
  String(book.adminComment).split(/\n\s*\n/).forEach((blk) => {
    const block = blk.trim();
    if (!block) return;
    const head = block.match(/^【(.+?)】$/);
    if (head) { mode = head[1].indexOf("登場人物") >= 0 ? "chars" : "memo"; return; }
    if (mode === "chars") {
      const nl = block.indexOf("\n");
      const first = (nl >= 0 ? block.slice(0, nl) : block).trim();
      if (/[：:]$/.test(first)) {
        out.characters.push({ name: first.replace(/[：:]\s*$/, "").trim(), desc: (nl >= 0 ? block.slice(nl + 1) : "").trim() });
        return;
      }
    }
    out.memo.push(block);
  });
  return out;
}

function detailHtmlV2(book) {
  const d = book.detail || {};
  const title = mainTitle(book);
  // 段落は文字列、または { text, links: [{ label, url }] }（段落のあとに外部リンクを添える）
  const extLink = (l) => `<a class="bd2-ext" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`;
  const paras = (v) => (Array.isArray(v) ? v : (v ? [v] : [])).map((t) => {
    const text = typeof t === "string" ? t : t.text;
    const links = typeof t === "string" ? [] : (t.links || []).filter((l) => l.url);
    return `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>` + (links.length ? `<p class="bd2-plinks">${links.map(extLink).join("")}</p>` : "");
  }).join("");
  const section = (id, head, inner) => inner
    ? `<section class="bd2-sec" aria-labelledby="bd2-${id}"><h2 class="bd2-h2" id="bd2-${id}">${head}</h2>${inner}</section>`
    : "";
  const { characters, memo } = splitAdminComment(book);
  const url = productUrl(book);

  // 入手先（外部リンク）：作品情報エリアの読み味タグの直下に出す
  const extLinks = [];
  if (url) extLinks.push(`<a class="bd2-ext" href="${url}" target="_blank" rel="noopener">出版社の紹介ページ ↗</a>`);
  (book.links || []).filter((l) => /^https?:/.test(l.url)).forEach((l) =>
    extLinks.push(`<a class="bd2-ext" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label || l.url)} ↗</a>`));

  // 書影・作品名
  // 受賞歴：文字列なら「受賞」、{ label, kind } なら kind（例：「選出」）を添える
  const awards = (d.awards || []).map((a) => {
    const label = typeof a === "string" ? a : a.label, kind = typeof a === "string" ? "受賞" : (a.kind || "受賞");
    return `<li><span class="bd2-awards__kind">${escapeHtml(kind)}</span>${escapeHtml(label)}</li>`;
  }).join("");
  const tags = (d.tags || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("");
  const original = (book.titleOriginal && book.titleOriginal !== title) ? `<p class="bd2-original" lang="en">${escapeHtml(book.titleOriginal)}</p>` : "";
  const hero = `
    <div class="bd2-hero">
      <div class="bd2-titles">
        <h1 class="bd2-title">${escapeHtml(title)}</h1>
        ${original}
      </div>
      <div class="bd2-head">
        <p class="bd2-author">${escapeHtml(book.author || "")}${book.country ? `<span class="bd2-country">${countryFlag(book.country) ? `<span class="bd2-flag" aria-hidden="true">${countryFlag(book.country)}</span>` : ""}${escapeHtml(book.country)}</span>` : ""}</p>
        ${awards ? `<ul class="bd2-awards" aria-label="受賞・選出">${awards}</ul>` : ""}
        ${tags ? `<ul class="bd2-tags" aria-label="ジャンル・読み味">${tags}</ul>` : ""}
        ${extLinks.length ? `<p class="bd2-publink">${extLinks.join("")}</p>` : ""}
      </div>
      <div class="bd2-cover">${coverHtml(book, "cover--bd2", url)}</div>
    </div>`;

  // 映像化（公開済み・開発中。版ごとに1行。視聴できる国内の公式ページは「Netflixで観る」など、できることをリンク文言にする）
  const adaptRows = (d.adaptations || []).map((a) => {
    // 企画中（dev）の状況はラベル「映像化企画中」で示すので、補足には出さない
    const meta = [a.kind, a.year, a.dev ? "" : a.status].filter(Boolean).map(escapeHtml).join("<span class=\"bd2-adapt__sep\" aria-hidden=\"true\">・</span>");
    const links = (a.links || []).filter((l) => l.url).map((l) =>
      `<a class="bd2-ext" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`).join("");
    return `<li${a.dev ? ' class="is-dev"' : ""}>${a.dev ? '<span class="bd2-adapt__dev">映像化企画中</span>' : ""}<span class="bd2-adapt__title">${escapeHtml(a.title)}</span>` +
      (meta ? `<span class="bd2-adapt__meta">${meta}</span>` : "") +
      ((a.notes || []).length ? `<div class="bd2-adapt__notes">${a.notes.map((n) => `<p>${escapeHtml(n)}</p>`).join("")}</div>` : "") +
      (links ? `<span class="bd2-adapt__links">${links}</span>` : "") + `</li>`;
  }).join("");

  // 登場人物
  const chars = characters.length
    ? `<dl class="bd2-chars">${characters.map((c) => `<div><dt>${escapeHtml(c.name)}</dt><dd>${escapeHtml(c.desc).replace(/\n/g, "<br>")}</dd></div>`).join("")}</dl>`
    : "";

  // 書誌情報（確認済みの項目だけ）
  const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "");
  const dm = String(book.publicationDateJa || "").match(/^(.*?)（(.+)）$/);
  const pubDate = dm ? dm[1] : (book.publicationDateJa || "");
  const label = book.labelJa || (dm ? dm[2] : "");
  const pub = book.translationStatus === "translated" && book.publisherJa
    ? escapeHtml(book.publisherJa) + (label ? `（${escapeHtml(label)}）` : "") : "";
  // 日本語版刊行：editionsJa があれば版ごとに1行（単行本／文庫／新訳版など）。掲載書影の版には「掲載書影」
  const eds = (book.editionsJa || []).map((e) =>
    `<span class="bd2-ed"><span class="bd2-ed__fmt">${escapeHtml(e.format)}</span>${escapeHtml(e.date || "")}` +
    (e.note ? `<span class="bd2-ed__note">（${escapeHtml(e.note)}）</span>` : "") +
    (e.cover ? `<span class="bd2-ed__cover">掲載書影</span>` : "") + `</span>`).join("");
  const biblioRows = [
    row("原題", book.titleOriginal ? `<span lang="en">${escapeHtml(book.titleOriginal)}</span>` : ""),
    row("原著刊行年", escapeHtml(book.originalYear || "")),
    row("著者", escapeHtml(book.author || "") + (book.authorOriginal ? `（<span lang="en">${escapeHtml(book.authorOriginal)}</span>）` : "")),
    row("訳者", escapeHtml(book.translator || "")),
    row("出版社", eds ? escapeHtml(book.publisherJa || "") : pub),
    eds ? row("日本語版刊行", eds) : row("刊行", escapeHtml(pubDate)),
    eds ? "" : row("形態", escapeHtml(book.formatJa || "")),
    row("ISBN", book.isbnJa ? escapeHtml(book.isbnJa) + (eds ? `<span class="bd2-ed__note">（掲載書影の版）</span>` : "") : ""),
  ].join("");
  const biblio = biblioRows ? `<dl class="bd2-biblio">${biblioRows}</dl>` : "";

  // この本を紹介した特集（実際に掲載している記事だけ）
  const featured = (d.featuredIn || []).map((f) =>
    `<li><a href="${f.url}"><span class="bd2-feat__title">${escapeHtml(f.label)}</span>${f.note ? `<span class="bd2-feat__note">${escapeHtml(f.note)}</span>` : ""}<span class="bd2-arrow" aria-hidden="true">→</span></a></li>`).join("");

  // 次に読むなら（既存の関連作品）
  const next = (book.relatedBooks || []).map((t) => {
    const rb = books.find((b) => b.titleJa === t || b.titleOriginal === t);
    if (rb) return `<li><a href="${bookUrl(rb.id)}"><span class="bd2-next__title">${escapeHtml(mainTitle(rb))}</span><span class="bd2-next__author">${escapeHtml(rb.author || "")}</span><span class="bd2-arrow" aria-hidden="true">→</span></a></li>`;
    return `<li><span class="bd2-next__title">${escapeHtml(t)}</span></li>`;
  }).join("");

  return `
    <div class="bd2">
      <p class="d-back"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>
      ${hero}
      ${d.catch ? `<p class="bd2-catch">${escapeHtml(d.catch).replace(/、/g, "、<wbr>")}</p>` : ""}
      ${section("synopsis", "あらすじ", paras(d.synopsis))}
      ${section("highlights", "読みどころ", paras(d.highlights))}
      ${section("adaptations", "映像化", adaptRows ? `<ul class="bd2-adapt">${adaptRows}</ul>` : "")}
      ${section("characters", "登場人物", chars)}
      ${section("memo", "読後メモ", paras(memo))}
      ${section("biblio", "書誌情報", biblio)}
      ${section("featured", "この本を紹介した特集", featured ? `<ul class="bd2-feat">${featured}</ul>` : "")}
      ${section("next", "次に読むなら", next ? `<ul class="bd2-next">${next}</ul>` : "")}
      <p class="d-back d-back--bottom"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>
    </div>`;
}

/* 詳細ページ本文のHTML（静的HTML生成でも使う） */
function detailHtml(book) {
  if (DETAIL_V2_IDS.includes(book.id)) return detailHtmlV2(book);
  const title = mainTitle(book);
  const badges = displayBadges(book).map(badgeHtml).join("");
  const genreLine = book.genre.join("・");
  const moodLine = (book.mood || []).join("・");

  // 基本情報（dl）
  const info = [
    detailRow("原題", book.titleOriginal),
    detailRow("著者", book.author),
    detailRow("国・地域", book.country),
    detailRow("出版社", book.translationStatus === "translated" ? book.publisherJa : ""),
    detailRow("翻訳者", book.translator),
    detailRow("日本語版発売日", book.publicationDateJa),
    detailRow("形態", book.formatJa),
    detailRow("ジャンル", genreLine),
    detailRow("読み味", moodLine),
    detailRow("海外評価", (book.awards || []).join(" / ")),
    detailRow("日本評価", (book.japanRecognition || []).join(" / ")),
    detailRow("読者反応", book.readerReaction),
    detailRow("映像化", book.adaptation),
  ].join("");

  // 管理人メモ（登場人物リスト＝H2＋人物名H3、管理人メモ＝H2＋本文に構造化）
  let adminBlock = "";
  if (book.hasAdminComment && book.adminComment) {
    adminBlock = renderAdminComment(book);
  }

  // 関連作品
  let relatedBlock = "";
  if (book.relatedBooks && book.relatedBooks.length) {
    const items = book.relatedBooks.map((t) => {
      const rb = books.find((b) => b.titleJa === t || b.titleOriginal === t);
      if (rb) return `<a class="related-chip" href="${bookUrl(rb.id)}">${t}</a>`;
      return `<span class="related-chip related-chip--plain">${t}</span>`;
    }).join("");
    relatedBlock = `
      <section class="d-section">
        <h2 class="d-h2">関連作品</h2>
        <div class="related-list">${items}</div>
      </section>`;
  }

  // 購入・参照リンク
  let linksBlock = "";
  if (book.links && book.links.length) {
    const items = book.links.map((l) => `<a class="d-link" href="${l.url}" target="_blank" rel="noopener">${l.label || l.url}</a>`).join("");
    linksBlock = `
      <section class="d-section">
        <h2 class="d-h2">購入・参照リンク</h2>
        <div class="d-links">${items}</div>
      </section>`;
  }

  const statusChip = book.translationStatus === "translated"
    ? `<span class="chip chip--ja">日本語版あり</span>`
    : `<span class="chip chip--wait">翻訳待ち（日本語版なし）</span>`;

  return `
    <p class="d-back"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>

    <div class="d-hero">
      <div class="d-cover">${coverHtml(book, "cover--detail", productUrl(book))}
        ${productUrl(book) ? `<a class="d-cover-btn" href="${productUrl(book)}" target="_blank" rel="noopener">商品ページを見る</a>` : ""}
      </div>
      <div class="d-head">
        <div class="card__badges">${badges}</div>
        <h1 class="d-title">${title}</h1>
        ${(book.titleOriginal && book.translationStatus === "translated") ? `<p class="d-original">原題：${book.titleOriginal}</p>` : ""}
        <p class="d-author">${book.author}${book.country ? `（${book.country}）` : ""}</p>
        <p class="d-status">${statusChip}</p>
        ${briefPublisher(book) ? `<p class="d-pub">${briefPublisher(book)}</p>` : ""}
      </div>
    </div>

    <section class="d-section">
      <h2 class="d-h2">作品情報</h2>
      <dl class="d-info">${info}</dl>
    </section>

    <section class="d-section">
      <h2 class="d-h2">紹介</h2>
      <p class="d-summary">${book.summary}</p>
      ${book.recommendedFor ? `<p class="d-rec"><b>こんな人におすすめ：</b>${book.recommendedFor}</p>` : ""}
    </section>

    ${adminBlock}
    ${relatedBlock}
    ${linksBlock}

    <p class="d-back d-back--bottom"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>
  `;
}

/* =========================================================
   カテゴリページ（category.html?cat=<key>）
   ========================================================= */
function markActiveCatNav(key) {
  $$("[data-cat]").forEach((a) => a.classList.toggle("is-active", a.getAttribute("data-cat") === key));
}

function updateCategorySeo(key, conf) {
  const url = SITE_BASE + "category.html?cat=" + encodeURIComponent(key);
  setAttrBySel("#seo-canonical", "href", url);
  setAttrBySel("#seo-og-title", "content", conf.title);
  setAttrBySel("#seo-og-desc", "content", conf.desc);
  setAttrBySel("#seo-og-url", "content", url);
  setAttrBySel("#seo-tw-title", "content", conf.title);
  setAttrBySel("#seo-tw-desc", "content", conf.desc);
}

function renderCategory() {
  const root = $("#category-list");
  if (!root) return;
  const key = getParam("cat");
  const conf = CATEGORIES[key];
  // 作品一覧ページへ移した分類（受賞作品・映像化作品・新着）は、新しいURLへ転送（履歴を残さない）
  if (conf && conf.page) {
    // 転送先は books-*.html（転送処理を持たない静的ページ）なので、転送ループにはならない
    setAttrBySel("#seo-canonical", "href", SITE_BASE + conf.page);
    document.title = conf.title;
    root.innerHTML = `<p class="empty empty--big">「${escapeHtml(conf.h1)}」の一覧は新しいページに移りました。<br>
      <a class="back-link" href="${conf.page}">${escapeHtml(conf.h1)}の一覧へ移動する →</a></p>`;
    location.replace(conf.page);
    return;
  }

  if (!conf) {
    document.title = "カテゴリ｜FICTION RADAR";
    root.innerHTML = `<p class="empty empty--big">カテゴリが見つかりませんでした。<br>
      <a class="back-link" href="books.html">← 作品一覧に戻る</a></p>`;
    return;
  }

  const sec = SECTIONS.find((s) => s.id === conf.sectionId);
  const list = categoryList(sec);

  document.title = conf.title;
  setMetaDescription(conf.desc);
  updateCategorySeo(key, conf);
  markActiveCatNav(key);

  const note = (sec && sec.weekly ? `${formatDot(siteLastUpdated)} 更新｜` : "") + (sec ? sec.note : "");
  const cards = list.map(cardHtml).join("") || `<p class="empty">このカテゴリの作品はまだありません。</p>`;

  root.innerHTML = `
    <p class="d-back"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>
    <div class="section__head">
      <h1 class="section__title">${escapeHtml(conf.h1)}</h1>
      <p class="section__note">${escapeHtml(note)}</p>
    </div>
    <div class="cards">${cards}</div>
    <p class="d-back d-back--bottom"><a class="back-link" href="books.html">← 作品一覧に戻る</a></p>`;
  initCovers(root);
}


/* =========================================================
   作品一覧ページ（books.html / books-awards.html / books-adaptations.html / books-new.html）
   4ページとも同じ機能・同じデザイン。違うのは初期表示の分類だけ（ページごとに固有URL・H1・title）。
   作品データは books の一元管理。各ページの初期HTML（対象作品のカード）は books-generator が
   ここと同じ関数で書き出すので、JSを実行しなくても対象作品とリンクを取得できる。
   ========================================================= */
const BOOK_LISTS = {
  all:         { file: "books.html",             tab: "すべての作品",   h1: "海外小説 作品一覧",
                 title: "海外小説 作品一覧｜FICTION RADAR",
                 desc: "FICTION RADARで紹介している海外小説の作品一覧。受賞作品・映像化作品・新着の翻訳本を、タイトル・著者・キーワードやジャンルから探せます。",
                 lead: "FICTION RADARで紹介している海外小説の一覧です。分類・キーワード・ジャンルを組み合わせて探せます。" },
  awards:      { file: "books-awards.html",      tab: "受賞作品",       cat: "awards",
                 title: "受賞作品 一覧｜海外文学賞・ミステリー賞の翻訳小説｜FICTION RADAR" },
  adaptations: { file: "books-adaptations.html", tab: "映像化作品",     cat: "adaptations",
                 title: "映像化作品 一覧｜ドラマ化・映画化された海外小説｜FICTION RADAR" },
  new:         { file: "books-new.html",         tab: "新着・注目作品", cat: "new",
                 title: "新着・注目の翻訳本｜FICTION RADAR" },
};
const BOOKS_STEP = 24; // 初期表示件数＝「もっと見る」1回で追加する件数

/* 分類ごとの対象作品（カテゴリページと同じ抽出。並びは applyFilters と同じ：追加日の新しい順） */
function bookListBase(key) {
  const conf = BOOK_LISTS[key];
  if (!conf || !conf.cat) return books.filter((b) => b.translationStatus === "translated");
  const sec = SECTIONS.find((s) => s.id === CATEGORIES[conf.cat].sectionId);
  if (sec && sec.weekly) {
    const picks = books.filter((b) => b.weeklyPick === true);
    return picks.length ? picks : books.filter((b) => b.section.includes(sec.id));
  }
  return books.filter((b) => sec && b.section.includes(sec.id));
}
function bookListMeta(key) {
  const conf = BOOK_LISTS[key];
  if (!conf.cat) return conf;
  const c = CATEGORIES[conf.cat];
  return Object.assign({ h1: c.h1, desc: c.desc, lead: c.desc }, conf);
}
function bookListSorted(key) {
  const keepQ = state.query, keepG = state.genre;
  state.query = ""; state.genre = "all";
  const list = applyFilters(bookListBase(key));
  state.query = keepQ; state.genre = keepG;
  return list;
}

function renderBooks() {
  const root = $("#books-results");
  if (!root) return;
  const key = root.getAttribute("data-books") || "all";
  const base = bookListSorted(key);
  const params = new URLSearchParams(location.search);
  state.query = (params.get("q") || "").trim();
  state.genre = params.get("genre") || "all";
  let limit = BOOKS_STEP;

  const search = $("#books-search"), genreSel = $("#books-genre"), countEl = $("#books-count"), clearEl = $("#books-clear");
  const genres = [...new Set(base.flatMap((b) => b.genre))].sort();
  if (state.genre !== "all" && !genres.includes(state.genre)) genres.push(state.genre);
  genreSel.innerHTML = `<option value="all">すべてのジャンル</option>` +
    genres.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join("");
  genreSel.value = state.genre;
  search.value = state.query;

  // 条件をURL（?q=&genre=）に残し、分類タブにも引き継ぐ（例：受賞作品＋ミステリー）
  function syncUrl() {
    const p = new URLSearchParams();
    if (state.query) p.set("q", state.query);
    if (state.genre !== "all") p.set("genre", state.genre);
    const qs = p.toString() ? "?" + p.toString() : "";
    history.replaceState(null, "", location.pathname + qs);
    $$(".bl-tabs a").forEach((a) => { a.href = a.getAttribute("data-file") + qs; });
  }

  function draw(focusFrom) {
    const list = applyFilters(base.slice());
    const shown = list.slice(0, limit);
    const filtered = !!state.query || state.genre !== "all";
    countEl.innerHTML = filtered
      ? `<strong>${list.length}</strong>作品が該当（${base.length}作品中）`
      : `<strong>${list.length}</strong>作品`;
    clearEl.hidden = !filtered;
    if (!list.length) {
      root.innerHTML = `<div class="bl-empty"><p class="bl-empty__title">条件に合う作品が見つかりませんでした。</p><p>キーワードやジャンルを変えるか、条件を解除してください。</p><button type="button" class="bl-clear" data-clear>条件を解除する</button></div>`;
    } else {
      const rest = list.length - shown.length;
      root.innerHTML = `<div class="cards">${shown.map(cardHtml).join("")}</div>` +
        (rest > 0 ? `<div class="top-more"><button type="button" class="top-more__btn" data-more>もっと見る（あと${rest}作品）</button></div>` : "");
    }
    initCovers(root);
    if (focusFrom != null) {
      const next = root.querySelectorAll(".cards .card")[focusFrom];
      if (next) next.focus({ preventScroll: true });
    }
  }
  function update() { limit = BOOKS_STEP; syncUrl(); draw(); }
  function clearAll() { state.query = ""; state.genre = "all"; search.value = ""; genreSel.value = "all"; update(); search.focus(); }

  search.addEventListener("input", (e) => { state.query = e.target.value.trim(); update(); });
  genreSel.addEventListener("change", (e) => { state.genre = e.target.value; update(); });
  clearEl.addEventListener("click", clearAll);
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear]")) clearAll();
    if (e.target.closest("[data-more]")) { const from = limit; limit += BOOKS_STEP; draw(from); }
  });
  syncUrl();
  draw();
}

/* =========================================================
   起動
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 最終更新日の表示（両ページ共通）
  $$("[data-last-updated]").forEach((el) => { el.textContent = formatDot(siteLastUpdated); });

  // 年表示
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  if ($("#sections")) {           // 一覧ページ
    renderIndex();
    setupIndexControls();
  }
  if ($("#book-detail")) {        // 詳細ページ
    renderDetail();
  }
  if ($("#category-list")) {       // カテゴリページ
    renderCategory();
  }
  if ($("#books-results")) {       // 作品一覧ページ
    renderBooks();
  }
});
