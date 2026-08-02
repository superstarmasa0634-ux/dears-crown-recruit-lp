export type NavigationItem = {
  label: string;
  href: string;
};

export type CtaItem = {
  id: "instagram" | "line";
  label: string;
  href: string;
  ariaLabel: string;
};

export type ImageContent = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
};

export type ContentSection = {
  id: string;
  eyebrow?: string;
  title?: string;
  body?: string;
  image?: ImageContent;
};

/**
 * LP上の文言・リンク・メディアは、このファイルだけで管理します。
 * 画像は /public/images/crown-lp/、動画は /public/videos/ に配置してください。
 */
export const siteConfig = {
  seo: {
    title: "DEAR'S CROWN｜採用情報",
    description: "DEAR'S CROWNの採用情報をご案内する公式ランディングページです。",
    siteName: "DEAR'S CROWN RECRUIT",
  },
  brand: {
    name: "DEAR'S CROWN",
    homeLabel: "DEAR'S CROWN 採用情報 トップへ",
  },
  navigation: [
    { label: "私たちについて", href: "#about" },
    { label: "募集情報", href: "#recruit" },
  ] satisfies NavigationItem[],
  hero: {
    videoSrc: "/videos/hero.mp4",
    posterSrc: undefined as string | undefined,
    ariaLabel: "DEAR'S CROWN 採用メインビジュアル",
  },
  sections: [
    {
      id: "about",
      eyebrow: "ABOUT",
      title: "コンテンツタイトル（仮）",
      body: "ここに紹介文を設定します。文章は後からこの設定ファイルで差し替えられます。",
      image: {
        src: "/images/crown-lp/about-placeholder.jpg",
        alt: "紹介画像（仮）",
        width: 1200,
        height: 1500,
      },
    },
    {
      id: "recruit",
      eyebrow: "RECRUIT",
      title: "募集情報（仮）",
      body: "ここに募集内容を設定します。画像・文章ともに後から差し替え可能です。",
      image: {
        src: "/images/crown-lp/recruit-placeholder.jpg",
        alt: "募集情報画像（仮）",
        width: 1200,
        height: 1500,
      },
    },
  ] satisfies ContentSection[],
  ctas: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/",
      ariaLabel: "InstagramでDEAR'S CROWNを見る",
    },
    {
      id: "line",
      label: "LINE",
      href: "https://line.me/",
      ariaLabel: "LINEでDEAR'S CROWNに問い合わせる",
    },
  ] satisfies CtaItem[],
  footer: {
    copyright: "© DEAR'S CROWN",
  },
} as const;
