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
  htmlHeading?: "CONCEPT" | "LEADERS" | "NATIONAL NETWORK" | "AWARDS";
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
    },
    {
      id: "concept",
      src: "/images/crown-lp/03-concept.webp",
      alt: "DEAR'S CROWNのコンセプト",
      width: 1448,
      height: 1086,
      htmlHeading: "CONCEPT",
    },
    {
      id: "leaders",
      src: "/images/crown-lp/04-leaders.webp",
      alt: "DEAR'S CROWNで活躍するリーダーたち",
      width: 1448,
      height: 1086,
      htmlHeading: "LEADERS",
    },
    {
      id: "network",
      src: "/images/crown-lp/05-network.webp",
      alt: "DEAR'S CROWNの全国ネットワーク",
      width: 1448,
      height: 1086,
      htmlHeading: "NATIONAL NETWORK",
    },
    {
      id: "awards",
      src: "/images/crown-lp/06-awards.webp",
      alt: "DEAR'S CROWNの表彰制度",
      width: 1448,
      height: 1086,
      htmlHeading: "AWARDS",
    },
    {
      id: "benefits",
      src: "/images/crown-lp/07-benefits.webp",
      alt: "DEAR'S CROWNの福利厚生",
      width: 1448,
      height: 1086,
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
  footer: {
    copyright: "© DEAR'S CROWN",
  },
} as const;
