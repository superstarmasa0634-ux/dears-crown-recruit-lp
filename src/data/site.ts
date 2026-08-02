export type NavigationItem = {
  label: string;
  href: string;
};

export type CtaItem = {
  id: "instagram" | "line";
  label: string;
  shortLabel: string;
  href: string;
  ariaLabel: string;
  variant: "primary" | "secondary";
};

export type ImageContent = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  story?: {
    eyebrow: string;
    title: string;
    body: string;
    instagramCtaLabel?: string;
  };
  applicationCta?: {
    heading: string;
    body: string;
  };
  priority?: boolean;
};

export type RecruitInformationGroup = {
  label: string;
  lines: readonly string[];
  href?: string;
};

/**
 * LPに表示する文言・リンク・メディアはこのファイルで一元管理します。
 * 画像: /public/images/crown-lp/
 * 動画: /public/videos/
 */
export const siteConfig = {
  seo: {
    title: "DEAR'S CROWN RECRUIT｜挑戦を続ける者だけが、王冠を手にする。",
    description:
      "挑戦する人が輝ける場所、DEAR'S CROWNの求人・採用情報。InstagramのDMまたはLINEから気軽に相談・応募できます。",
    siteName: "DEAR'S CROWN RECRUIT",
    ogImage: "/images/crown-lp/02-renewal.webp",
  },
  brand: {
    name: "DEAR'S CROWN",
    homeLabel: "DEAR'S CROWN 採用情報 トップへ",
  },
  navigation: [
    { label: "CONCEPT", href: "#concept" },
    { label: "ENTRY", href: "#entry" },
  ] satisfies NavigationItem[],
  hero: {
    videoSrc: "/videos/hero.mp4",
    posterSrc: undefined as string | undefined,
    preload: "auto" as const,
    durationSeconds: 33,
    ariaLabel: "DEAR'S CROWN 採用メインビジュアル",
    catchphrase: "挑戦を続ける者だけが、\n王冠を手にする。",
    objectPosition: "center center",
  },
  images: [
    {
      id: "renewal",
      src: "/images/crown-lp/02-renewal.webp",
      alt: "DEAR'S CROWN リニューアルメッセージ",
      width: 864,
      height: 1820,
      story: {
        eyebrow: "RENEWAL OPEN",
        title: "洗練された空間で、新しい自分が始まる。",
        body: "高級感のある空間は、お客様のためだけではありません。\n\n毎日働くキャスト自身が誇りを持てる場所。\n\n夢を持った仲間が集まり、\n毎日が刺激になる環境です。",
      },
    },
    {
      id: "concept",
      src: "/images/crown-lp/03-concept.webp",
      alt: "DEAR'S CROWNのコンセプト",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "CONCEPT",
        title: "理想で終わらせない。",
        body: "変わりたい。\n\n稼ぎたい。\n\n人生を変えたい。\n\nそう思った瞬間から挑戦は始まっています。\n\nその決意を結果へ変えるために、\n\n私たちは本気で向き合います。",
      },
    },
    {
      id: "leaders",
      src: "/images/crown-lp/04-leaders.webp",
      alt: "DEAR'S CROWNで活躍するリーダーたち",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "LEADERS",
        title: "未経験からでも、ここまで来られる。",
        body: "現在活躍している役職者の多くも、\n最初は未経験からのスタートでした。\n\n経験よりも、\n\n努力を正しく積み重ねられる環境。\n\nだからこそ、\n\n最短で成長できる教育体制があります。",
      },
    },
    {
      id: "network",
      src: "/images/crown-lp/05-network.webp",
      alt: "DEAR'S CROWNの全国ネットワーク",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "RIO GROUP",
        title: "挑戦の舞台は、日本全国へ。",
        body: "DEAR'S CROWNは、\n\nRIO GROUPの一員です。\n\n全国へ広がるブランドだからこそ、\n\n店舗の枠を超えた挑戦があります。\n\n一つの店舗で終わらない。\n\nあなたの可能性を広げるステージがあります。",
      },
    },
    {
      id: "awards",
      src: "/images/crown-lp/06-awards.webp",
      alt: "DEAR'S CROWNの表彰制度",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "AWARDS",
        title: "努力は、必ず称えられる。",
        body: "年2回の表彰式。\n\nBBQ。\n\nグループ運動会。\n\n仲間と笑い、\n\n本気で競い、\n\n本気で喜ぶ。\n\nそれもDEAR'Sの文化です。",
      },
    },
    {
      id: "benefits",
      src: "/images/crown-lp/07-benefits.webp",
      alt: "DEAR'S CROWNの福利厚生",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "SPECIAL BENEFITS",
        title: "今だけ。",
        body: "リニューアルオープンを記念し、\n\n期間限定で\n\n特別日給をご用意しています。\n\nこの条件でスタートできるのは、\n\n今だけです。",
        instagramCtaLabel: "最高日給133,330円へ挑戦する",
      },
    },
    {
      id: "support",
      src: "/images/crown-lp/08-support.webp",
      alt: "DEAR'S CROWNのサポート体制",
      width: 1448,
      height: 1086,
      applicationCta: {
        heading: "まずは相談からでも大丈夫です。",
        body: "応募を迷っている方でも、\n質問・相談・店内見学だけでも歓迎しています。\n\nInstagramのDM・LINEのどちらからでもお気軽にお問い合わせください。",
      },
    },
    {
      id: "message",
      src: "/images/crown-lp/09-message.webp",
      alt: "DEAR'S CROWNからのメッセージ",
      width: 1448,
      height: 1086,
      applicationCta: {
        heading: "一歩踏み出すきっかけを。",
        body: "本気で変わりたいと思った瞬間が、新しいスタートです。\n\nDears CROWNは、その一歩を全力でサポートします。",
      },
    },
    {
      id: "philosophy",
      src: "/images/crown-lp/10-philosophy.webp",
      alt: "DEAR'S CROWNのフィロソフィー",
      width: 1448,
      height: 1086,
      story: {
        eyebrow: "GROUP POLICY",
        title: "自分が育てば、人が育つ。",
        body: "挑戦する姿が、次の誰かの勇気になる。",
      },
    },
  ] satisfies ImageContent[],
  recruitInformation: {
    eyebrow: "RECRUIT INFORMATION",
    title: "募集要項",
    groups: [
      {
        label: "募集対象",
        lines: ["未経験歓迎", "経験者歓迎", "18歳以上（高校生不可）"],
      },
      {
        label: "給与",
        lines: ["今だけ特別日給 13,333円", "各種賞金あり", "売上バックあり"],
      },
      {
        label: "サポート",
        lines: ["上京サポート", "店内見学歓迎", "未経験研修あり", "相談だけでも歓迎"],
      },
      {
        label: "勤務地",
        lines: ["〒160-0021", "東京都新宿区歌舞伎町2丁目10-1", "石黒商事ビルB2"],
      },
      {
        label: "営業時間",
        lines: ["20:00〜25:00"],
      },
      {
        label: "お問い合わせ",
        lines: ["TEL", "03-6233-9442"],
        href: "tel:03-6233-9442",
      },
    ] satisfies RecruitInformationGroup[],
  },
  ctas: [
    {
      id: "instagram",
      label: "InstagramでDM相談・応募",
      shortLabel: "InstagramでDM相談",
      href: "https://www.instagram.com/dears.crown.tokyo",
      ariaLabel: "InstagramのDMでDEAR'S CROWNへ相談・応募する",
      variant: "primary",
    },
    {
      id: "line",
      label: "LINEで相談・応募",
      shortLabel: "LINEで相談・応募",
      href: "https://line.me/ti/p/IqOa-KrsgW",
      ariaLabel: "LINEでDEAR'S CROWNへ相談・応募する",
      variant: "secondary",
    },
  ] satisfies CtaItem[],
  hostCall: {
    eyebrow: "BEYOND THE STAGE",
    title: "HOST CALL",
    subtitle: "累計1億回再生突破",
    body: "DEAR'S ACE所属キャストも出演。\n\n日本中から注目される舞台で、\n\n本気で挑戦しています。\n\n夢は、\n\n画面の向こうではなく、\n\nあなた自身が主役になること。",
    linkLabel: "HOST CALL Official",
    href: "https://youtube.com/@lastcall_official?si=d0uwA0oBGwZJnIPu",
  },
  entry: {
    eyebrow: "ENTRY",
    title: "王冠を手にする、その一歩を。",
    body: "相談からでも構いません。\nあなたの挑戦を、ここから始めてください。",
  },
  footer: {
    copyright: "© DEAR'S CROWN",
  },
} as const;
