/** Pure SEO route registry — safe for Node build scripts and the browser. */

export type SeoChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export const SEO_HOME_PAGE_TITLE =
  "IDX Exchange - Decentralized Crypto Perpetual Futures (Perp) Exchange";

export const SITE_DESCRIPTION =
  "Trade crypto perpetual futures on IDX Exchange, a decentralized perpetual (perp) exchange offering secure, non-custodial trading, deep liquidity, low fees, and seamless on-chain derivatives trading.";

export interface SeoRouteDefinition {
  path: string;
  titleSuffix: string;
  /** When set, used as the full document title (no `| broker` suffix). */
  pageTitle?: string;
  description: string;
  /** Route-specific keywords meta; falls back to site-wide VITE_SEO_KEYWORDS. */
  keywords?: string;
  /** Site path for the share image. Falls back to /og-image.jpg. */
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  /** Included in sitemap.xml when true (default false for aux routes). */
  indexable?: boolean;
  changefreq?: SeoChangeFreq;
  priority?: number;
}

export const SEO_NOINDEX_PREFIXES = [
  "/ai-futures-bot",
  "/portfolio",
  "/perp",
  "/rewards/affiliate",
] as const;

export const SEO_ROBOTS_DISALLOW = [
  "/ai-futures-bot",
  "/portfolio",
  "/portfolio/",
  "/perp",
  "/perp/",
  "/tradingview/",
] as const;

const SITE_DESCRIPTION_FALLBACK = SITE_DESCRIPTION;

export const SEO_HOME_ROUTE: SeoRouteDefinition = {
  path: "/",
  titleSuffix: "IDX Exchange",
  pageTitle: SEO_HOME_PAGE_TITLE,
  description: SITE_DESCRIPTION,
  indexable: true,
  changefreq: "weekly",
  priority: 1,
};

export const SEO_INDEXABLE_ROUTES: SeoRouteDefinition[] = [
  {
    path: "/futures",
    titleSuffix: "Futures",
    description:
      "Trade crypto perpetual futures with deep liquidity, low fees, and up to 100x leverage on IDX Exchange.",
    indexable: true,
    changefreq: "daily",
    priority: 0.9,
  },
  {
    path: "/markets",
    titleSuffix: "Markets",
    description:
      "Browse perpetual futures markets, compare pairs, and open trades on IDX Exchange.",
    indexable: true,
    changefreq: "daily",
    priority: 0.8,
  },
  {
    path: "/swap",
    titleSuffix: "Bridge/Swap",
    description:
      "Bridge and swap assets across supported chains from IDX Exchange.",
    indexable: true,
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/leaderboard",
    titleSuffix: "Leaderboard",
    description: "See top traders and rankings on IDX Exchange.",
    indexable: true,
    changefreq: "daily",
    priority: 0.6,
  },
  {
    path: "/points",
    titleSuffix: "Points",
    description: "View trading points and rewards activity on IDX Exchange.",
    indexable: true,
    changefreq: "weekly",
    priority: 0.5,
  },
  {
    path: "/fees",
    titleSuffix: "IDX Exchange Perpetual Trading Fees",
    description:
      "IDX Exchange perpetual trading fees: crypto perps from 1.9 bps maker and 4.9 bps taker, RWA perps from 0 bps maker and 4.9 bps taker. See the full schedule.",
    indexable: true,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/affiliate-program",
    titleSuffix: "IDX Exchange Affiliate Program",
    description:
      "Join the IDX Exchange affiliate program. Get a referral code, share it with traders, and earn commission on the trading fees from referred trades.",
    keywords:
      "IDX Exchange affiliate program, crypto affiliate program, perpetual futures referral, trading fee commission, IDX referral code, crypto referral program",
    indexable: true,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/guides/crypto-trading-bots-vs-ai-agents-2027",
    titleSuffix: "Do Crypto Trading Bots Make Money in 2027? Bots vs AI Agents",
    pageTitle:
      "Do Crypto Trading Bots Make Money in 2027? Bots vs AI Agents | IDX",
    description:
      "2027 study: crypto trading bots vs AI agents on Binance, OKX, Bybit, and Bitget — grids, copy trading, and research on real profits. Practice perps on IDX Exchange.",
    keywords:
      "do crypto trading bots make money, crypto trading bots 2027, AI trading agents, trading bots vs AI agents, Binance grid bot, OKX trading bots, Bybit futures grid, Bitget bot copy trading",
    ogImage:
      "/guides/crypto-trading-bots-2027/binance-spot-grid-trading-bots-marketplace-2027.webp",
    ogImageWidth: 1400,
    ogImageHeight: 1041,
    indexable: true,
    changefreq: "monthly",
    priority: 0.85,
  },
  {
    path: "/guides/why-grid-bots-lose-money",
    titleSuffix: "Why Grid Bots Lose Money: Fees, Funding, and Liquidation",
    pageTitle: "Why Grid Bots Lose Money: Fees, Funding, and Liquidation | IDX",
    description:
      "Why futures grid bots lose money: round-trip fees, 8-hour funding, and liquidation inside the range. Worked math, then practice perps on IDX Exchange.",
    keywords:
      "why grid bots lose money, futures grid liquidation, grid bot fees, funding rate grid bot, grid trading break even, perpetual grid bot losses",
    ogImage:
      "/guides/why-grid-bots-lose-money/binance-futures-grid-manual-settings-leverage-range-2027.webp",
    ogImageWidth: 800,
    ogImageHeight: 1220,
    indexable: true,
    changefreq: "monthly",
    priority: 0.84,
  },
];

/** Routes that get static index.html copies in build.ts (includes noindex app pages). */
export const SEO_STATIC_BUILD_ROUTES: SeoRouteDefinition[] = [
  SEO_HOME_ROUTE,
  ...SEO_INDEXABLE_ROUTES,
  {
    path: "/perp",
    titleSuffix: "Futures",
    description:
      "Trade crypto perpetual futures with deep liquidity on IDX Exchange.",
  },
  {
    path: "/portfolio",
    titleSuffix: "Portfolio",
    description: "View your IDX Exchange portfolio, positions, and balances.",
  },
  {
    path: "/portfolio/positions",
    titleSuffix: "Positions",
    description: "Manage open perpetual futures positions on IDX Exchange.",
  },
  {
    path: "/portfolio/orders",
    titleSuffix: "Orders",
    description: "Review open and historical orders on IDX Exchange.",
  },
  {
    path: "/portfolio/fee",
    titleSuffix: "Fee tier",
    description: "View your fee tier and trading volume on IDX Exchange.",
  },
  {
    path: "/portfolio/api-key",
    titleSuffix: "API Keys",
    description: "Create and manage API keys for IDX Exchange.",
  },
  {
    path: "/portfolio/setting",
    titleSuffix: "Settings",
    description: "Portfolio and account settings on IDX Exchange.",
  },
];

export function normalizeSeoPath(pathname: string): string {
  let path = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path;
}

export function stripBasePath(pathname: string, basePath = "/"): string {
  const base =
    basePath.endsWith("/") && basePath.length > 1
      ? basePath.slice(0, -1)
      : basePath;
  if (base !== "/" && pathname.startsWith(base)) {
    const stripped = pathname.slice(base.length);
    return stripped ? normalizeSeoPath(stripped) : "/";
  }
  return normalizeSeoPath(pathname);
}

export function isNoindexPath(pathname: string, basePath = "/"): boolean {
  const path = stripBasePath(pathname, basePath);
  return SEO_NOINDEX_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

export function getSeoRouteForPath(
  pathname: string,
  basePath = "/",
): SeoRouteDefinition | undefined {
  const path = stripBasePath(pathname, basePath);
  if (path === "/") return SEO_HOME_ROUTE;
  return SEO_STATIC_BUILD_ROUTES.find((route) => route.path === path);
}

export interface ResolvedSeo {
  path: string;
  titleSuffix: string;
  description: string;
  noindex: boolean;
}

export function resolveSeoForPath(
  pathname: string,
  options: {
    basePath?: string;
    brokerName?: string;
    siteDescription?: string;
  } = {},
): ResolvedSeo {
  const basePath = options.basePath ?? "/";
  const path = stripBasePath(pathname, basePath);
  const route = getSeoRouteForPath(path, basePath);
  const noindex = isNoindexPath(path, basePath);

  return {
    path,
    titleSuffix: route?.titleSuffix ?? options.brokerName ?? "IDX Exchange",
    description:
      route?.description ??
      options.siteDescription ??
      SITE_DESCRIPTION_FALLBACK,
    noindex,
  };
}

export function getSitemapRoutes(): SeoRouteDefinition[] {
  return [SEO_HOME_ROUTE, ...SEO_INDEXABLE_ROUTES.filter((r) => r.indexable)];
}

export function buildPageTitle(
  titleSuffix: string,
  brokerName: string,
): string {
  return `${titleSuffix} | ${brokerName}`;
}

export function resolvePageTitle(
  route: SeoRouteDefinition | undefined,
  brokerName: string,
): string {
  if (route?.pageTitle) return route.pageTitle;
  return buildPageTitle(route?.titleSuffix ?? "IDX Exchange", brokerName);
}

export function buildCanonicalUrl(
  siteUrl: string,
  pathname: string,
  basePath = "/",
): string {
  const path = stripBasePath(pathname, basePath);
  const origin = siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
  const base =
    basePath.endsWith("/") && basePath.length > 1
      ? basePath.slice(0, -1)
      : basePath === "/"
        ? ""
        : basePath;
  if (path === "/") {
    const url = `${origin}${base}/`;
    return url.replace(/([^:]\/)\/+/g, "$1");
  }
  // Production host 301s `/futures` → `/futures/`; canonical + sitemap must match slash URLs.
  const pathWithTrailingSlash = path.endsWith("/") ? path : `${path}/`;
  return `${origin}${base}${pathWithTrailingSlash}`.replace(
    /([^:]\/)\/+/g,
    "$1",
  );
}
