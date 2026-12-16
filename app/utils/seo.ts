import { getRuntimeConfig, getRuntimeConfigArray } from "./runtime-config";
import {
  buildCanonicalUrl,
  buildPageTitle,
  getSeoRouteForPath,
  resolveSeoForPath,
} from "./seo-routes";

export interface SEOConfig {
  siteName?: string;
  siteDescription?: string;
  siteUrl?: string;
  language?: string;
  locale?: string;
  twitterHandle?: string;
  themeColor?: string;
  keywords?: string;
}

type MetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

type LinkTag = {
  rel: string;
  href: string;
  hrefLang?: string;
};

export type SeoTag = MetaTag | LinkTag;

const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "vi", name: "Tiếng Việt", flag: "🇻🇳" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇷" },
  { code: "uk", name: "Українська", flag: "🇺🇦" },
  { code: "pl", name: "Polski", flag: "🇵🇱" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱" },
];

export function getUserLanguage(): string {
  if (typeof window !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get("lang");
    if (langParam) {
      return langParam;
    }

    if (navigator.language) {
      return navigator.language.split("-")[0];
    }
  }
  return "en";
}

export function getSEOConfig(): SEOConfig {
  return {
    siteName: getRuntimeConfig("VITE_SEO_SITE_NAME"),
    siteDescription: getRuntimeConfig("VITE_SEO_SITE_DESCRIPTION"),
    siteUrl: getRuntimeConfig("VITE_SEO_SITE_URL"),
    language: getRuntimeConfig("VITE_SEO_SITE_LANGUAGE"),
    locale: getRuntimeConfig("VITE_SEO_SITE_LOCALE"),
    twitterHandle: getRuntimeConfig("VITE_SEO_TWITTER_HANDLE"),
    themeColor: getRuntimeConfig("VITE_SEO_THEME_COLOR"),
    keywords: getRuntimeConfig("VITE_SEO_KEYWORDS"),
  };
}

function getBasePath(): string {
  return getRuntimeConfig("VITE_BASE_URL") || import.meta.env.BASE_URL || "/";
}

function getAvailableLanguages(): string[] {
  const languages = getRuntimeConfigArray("VITE_AVAILABLE_LANGUAGES");
  if (languages.length === 0) return ["en"];

  return languages
    .map((code: string) => code.trim())
    .filter((code: string) =>
      SUPPORTED_LANGUAGES.some((lang) => lang.code === code),
    );
}

function generateHrefLangLinks(path: string): LinkTag[] {
  const config = getSEOConfig();
  const siteUrl = config.siteUrl;

  if (!siteUrl) return [];

  const availableLanguages = getAvailableLanguages();
  const links: LinkTag[] = [];

  availableLanguages.forEach((langCode) => {
    const url = new URL(buildCanonicalUrl(siteUrl, path, getBasePath()));

    if (langCode !== "en") {
      url.searchParams.set("lang", langCode);
    }

    links.push({
      rel: "alternate",
      hrefLang: langCode,
      href: url.toString(),
    });
  });

  if (availableLanguages.length > 1) {
    links.push({
      rel: "alternate",
      hrefLang: "x-default",
      href: buildCanonicalUrl(siteUrl, path, getBasePath()),
    });
  }

  return links;
}

export function getOgImageUrl(siteUrl?: string): string | undefined {
  return absoluteAssetUrl(siteUrl || getSEOConfig().siteUrl, "/og-image.jpg");
}

function absoluteAssetUrl(
  siteUrl: string | undefined,
  assetPath: string,
  basePath = "/",
): string | undefined {
  if (!siteUrl) return undefined;
  if (/^https?:\/\//.test(assetPath)) return assetPath;
  const origin = siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
  const path = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  const base =
    basePath.endsWith("/") && basePath.length > 1
      ? basePath.slice(0, -1)
      : basePath;
  const prefixed = !base || base === "/" ? path : `${base}${path}`;
  return `${origin}${prefixed}`;
}

export interface GetPageMetaOptions {
  pathname?: string;
  pageTitle?: string;
}

export function getPageMeta(options: GetPageMetaOptions = {}): SeoTag[] {
  const config = getSEOConfig();
  const basePath = getBasePath();
  const pathname =
    options.pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "/");
  const resolved = resolveSeoForPath(pathname, {
    basePath,
    brokerName: getRuntimeConfig("VITE_ORDERLY_BROKER_NAME") || "IDX",
    siteDescription: config.siteDescription,
  });
  const route = getSeoRouteForPath(resolved.path, basePath);

  const pageTitle =
    options.pageTitle ??
    route?.pageTitle ??
    config.siteName ??
    buildPageTitle(
      resolved.titleSuffix,
      getRuntimeConfig("VITE_ORDERLY_BROKER_NAME") || "IDX",
    );
  const description = resolved.description;
  const siteUrl = config.siteUrl;
  const canonical = siteUrl
    ? buildCanonicalUrl(siteUrl, resolved.path, basePath)
    : "";
  const metaImage = route?.ogImage
    ? absoluteAssetUrl(siteUrl, route.ogImage, basePath)
    : getOgImageUrl(siteUrl);
  const metaKeywords = route?.keywords || config.keywords;

  const tags: SeoTag[] = [];

  if (pageTitle) {
    tags.push({ title: pageTitle });
  }

  if (description) {
    tags.push({ name: "description", content: description });
  }

  tags.push({
    name: "robots",
    content: resolved.noindex ? "noindex, nofollow" : "index, follow",
  });

  if (metaKeywords) {
    tags.push({ name: "keywords", content: metaKeywords });
  }

  if (config.themeColor) {
    tags.push({ name: "theme-color", content: config.themeColor });
  }

  if (canonical) {
    tags.push({ rel: "canonical", href: canonical });
  }

  if (siteUrl) {
    tags.push({ property: "og:type", content: "website" });

    if (pageTitle) {
      tags.push({ property: "og:title", content: pageTitle });
    }

    if (config.siteName) {
      tags.push({ property: "og:site_name", content: config.siteName });
    }

    if (canonical) {
      tags.push({ property: "og:url", content: canonical });
    }

    if (metaImage) {
      tags.push({ property: "og:image", content: metaImage });
    }

    if (description) {
      tags.push({ property: "og:description", content: description });
    }

    if (config.locale) {
      tags.push({ property: "og:locale", content: config.locale });
    }
  }

  tags.push({ name: "twitter:card", content: "summary_large_image" });

  if (pageTitle) {
    tags.push({ name: "twitter:title", content: pageTitle });
  }

  if (description) {
    tags.push({ name: "twitter:description", content: description });
  }

  if (config.twitterHandle) {
    tags.push({ name: "twitter:site", content: config.twitterHandle });
  }

  if (metaImage) {
    tags.push({ name: "twitter:image", content: metaImage });
  }

  tags.push(...generateHrefLangLinks(resolved.path));
  return tags;
}

export function getFaqPageStructuredData(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getHomeStructuredData(): Record<string, unknown> {
  const config = getSEOConfig();
  const siteUrl = config.siteUrl || "https://dex.idxsolana.io";
  const siteName = config.siteName || "IDX Exchange";

  const origin = siteUrl.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteName,
        url: siteUrl,
        description: config.siteDescription,
        inLanguage: config.language || "en",
      },
      {
        "@type": "Organization",
        name: siteName,
        url: siteUrl,
        logo: `${origin}/exchange-home/logo.png`,
        sameAs: [
          "https://x.com/IDX_CryptoEx",
          "https://discord.gg/9AkawpRehw",
          "https://t.me/IDX_Official",
          "https://www.idxsolana.io/",
          "https://docs.idxsolana.io/idx-exchange",
          "https://tools.idxsolana.io/",
          "https://www.idxwallet.com/",
        ],
      },
      {
        "@type": "WebApplication",
        name: "IDX Exchange",
        url: siteUrl,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
      },
    ],
  };
}
