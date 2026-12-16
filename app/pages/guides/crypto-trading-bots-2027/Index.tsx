import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  API_KEYS_URL,
  DOCS_EXCHANGE_API_URL,
  DOCS_EXCHANGE_DEMO_URL,
  DOCS_URL,
  FUTURES_URL,
  GRID_LOSSES_GUIDE_URL,
} from "@/config/exchange/urls";
import { usePageSEO } from "@/hooks/usePageSEO";
import { getFaqPageStructuredData } from "@/utils/seo";
import { renderSEOTags } from "@/utils/seo-tags";
import { removeStaticHero } from "@/utils/staticHero";
import "@/styles/affiliate-program.css";
import "@/styles/crypto-trading-bots-guide.css";
import "@/styles/fees-page.css";
import "@/styles/home-faq.css";

const LAST_UPDATED = "December 16, 2026";
const GUIDE_PATH = "/guides/crypto-trading-bots-vs-ai-agents-2027";
const IMG = "/guides/crypto-trading-bots-2027";
/** Keep in sync with seo-routes titleSuffix (client adds `| IDX`). */
const META_TITLE_SUFFIX =
  "Do Crypto Trading Bots Make Money in 2027? Bots vs AI Agents";
const META_DESCRIPTION =
  "2027 study: crypto trading bots vs AI agents on Binance, OKX, Bybit, and Bitget — grids, copy trading, and research on real profits. Practice perps on IDX Exchange.";

const MARKET_MAP = [
  {
    exchange: "Binance",
    bots: "Spot Grid, Futures Grid, Futures DCA, Arbitrage Bot, rebalancing, TWAP",
    copy: "Copy grid strategies from marketplace cards",
  },
  {
    exchange: "OKX",
    bots: "Spot/Futures Grid, Spot/Futures DCA, Martingale, Smart Arbitrage, Signal Bot, Smart Portfolio",
    copy: "Bot Marketplace + Signal Marketplace",
  },
  {
    exchange: "Bybit",
    bots: "Spot/Futures Grid, DCA, Futures Martingale, Futures Combo",
    copy: "Fusion Rankings + Copy For Free on live bots",
  },
  {
    exchange: "Bitget",
    bots: "Spot/Futures Grid, Position Grid, DCA, Martingale, Trend-following, Signal bots",
    copy: "Dedicated Bot copy trading with profit share",
  },
  {
    exchange: "Also common",
    bots: "Gate, KuCoin, Pionex, MEXC, BingX, HTX, XT — heavy grid/DCA/CTA stacks",
    copy: "Varies by venue; Pionex/Gate especially dense",
  },
];

const BOT_TYPES = [
  {
    title: "Grid bots",
    body: "Place buy and sell ladders inside a price range. Work best in sideways markets. If price trends out of range, the bot can sit fully long or fully sold while unrealized loss grows.",
  },
  {
    title: "DCA bots",
    body: "Buy a fixed size on a schedule. Costs are mostly trading fees. Simple, but they do not reverse a sustained downtrend.",
  },
  {
    title: "Martingale / add-on dips",
    body: "Buy more as price falls to lower average cost. Capital needs can explode — official examples often require many times the “initial” order once every add-on fills.",
  },
  {
    title: "Funding / spot–perp arb",
    body: "Hold offsetting spot and perp legs to farm funding. Not risk-free: funding can flip, legs can slip, and extreme markets add ADL / auto-reduce risk.",
  },
  {
    title: "Copy trading / bot copy",
    body: "Mirror a leader’s trades or bot parameters. You inherit leverage, timing, fees, and drawdowns. Leaderboard ROI is not your ROI after slippage.",
  },
  {
    title: "AI agents",
    body: "Marketing label for systems that research, plan, or execute with models. Some are rule bots with chat UI. Real agents still need hard risk limits — and public contests often lose money.",
  },
];

const FAQS = [
  {
    question: "Do crypto trading bots make money in 2027?",
    answer:
      "Sometimes in the right market regime — for example a grid in a range. They are not a guaranteed income machine. Fees, funding, leverage, and trend breakouts can erase grid profits or liquidate futures bots. Treat leaderboard screenshots as marketing, not a personal forecast.",
  },
  {
    question:
      "What is the difference between a strategy bot and an AI trading agent?",
    answer:
      "A strategy bot follows fixed rules you (or a template) set — grid spacing, DCA interval, martingale steps. An AI agent is sold as something that can interpret conditions and revise a plan. Many “AI bots” are still rule engines with a chatbot skin. Judge the decision process, not the label.",
  },
  {
    question: "Is copy trading safer than running my own bot?",
    answer:
      "It is simpler, not safer. You still hold the leverage and pay fees. You also depend on the leader’s risk habits and on fill quality that may differ from theirs. Prefer long running-time records and disclosed drawdowns over one-week ROI spikes.",
  },
  {
    question: "Why do AI trading agents get so much hype?",
    answer:
      "Because the promise is set-and-forget profit. Public experiments and retail studies keep showing the opposite for most users: overtrading, inconsistent decisions, and large collective losses. Scams also use “AI bot” language on Telegram to demand deposits and fake withdrawal fees.",
  },
  {
    question: "Does IDX Exchange have Binance-style grid bots?",
    answer:
      "IDX Exchange is a wallet-funded perpetual futures venue. This guide explains the wider market so you can judge bots and agents honestly. Practice risk and order flow on IDX with demo USDC before using any automation elsewhere.",
  },
  {
    question: "How should I practice before using bots?",
    answer:
      "Learn maker vs taker fees, funding, liquidation, and position sizing on a real perp UI first. IDX Exchange offers a demo path with test USDC so you can build habits without mainnet capital.",
  },
];

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: META_TITLE_SUFFIX,
  description: META_DESCRIPTION,
  dateModified: "2026-12-16",
  datePublished: "2026-12-16",
  author: {
    "@type": "Organization",
    name: "IDX Exchange",
  },
  publisher: {
    "@type": "Organization",
    name: "IDX Exchange",
    url: "https://dex.idxsolana.io/",
  },
  mainEntityOfPage: `https://dex.idxsolana.io${GUIDE_PATH}/`,
  image: [
    `https://dex.idxsolana.io${IMG}/binance-spot-grid-trading-bots-marketplace-2027.webp`,
    `https://dex.idxsolana.io${IMG}/bybit-futures-grid-bot-copy-trading-leaderboard-2027.webp`,
  ],
};

function Figure({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure className="tbg-figure">
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      <figcaption className="tbg-caption">{caption}</figcaption>
    </figure>
  );
}

export default function CryptoTradingBotsGuideIndex() {
  const { pathname } = useLocation();
  const { tags, pageTitle } = usePageSEO(META_TITLE_SUFFIX);
  const faqLd = getFaqPageStructuredData(FAQS);

  useEffect(() => {
    removeStaticHero();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      {renderSEOTags(tags, pageTitle)}
      <Helmet>
        <meta property="og:type" content="article" />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta name="twitter:description" content={META_DESCRIPTION} />
        <meta
          property="og:image"
          content={`https://dex.idxsolana.io${IMG}/binance-spot-grid-trading-bots-marketplace-2027.webp`}
        />
        <meta
          name="twitter:image"
          content={`https://dex.idxsolana.io${IMG}/binance-spot-grid-trading-bots-marketplace-2027.webp`}
        />
        <script type="application/ld+json">{JSON.stringify(ARTICLE_LD)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <div className="ex-root ap-page tbg-page">
        <section className="ap-section ap-light ap-hero tbg-hero">
          <div className="ex-wrap">
            <div className="tbg-hero-grid">
              <div className="tbg-hero-copy">
                <p className="ap-kicker">Market study · 2027</p>
                <h1 className="ap-h1">
                  Crypto trading bots vs AI agents: do they make money in 2027?
                </h1>
                <p className="ap-lead">
                  A market study of strategy bots, copy trading, and AI agents
                  on Binance, OKX, Bybit, Bitget, and Orderly — with real
                  product screenshots, public research, and an honest read on
                  profits.
                </p>
                <div className="ex-actions">
                  <Link className="ex-btn ex-btn-primary" to={FUTURES_URL}>
                    Open futures
                  </Link>
                  <a
                    className="ex-btn ex-btn-ghost"
                    href={DOCS_EXCHANGE_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try demo USDC
                  </a>
                </div>
                <p className="ap-note">
                  Not financial advice. Screenshots are for education and were
                  captured from public product pages. Last updated:{" "}
                  {LAST_UPDATED}.
                </p>
              </div>
              <nav className="tbg-toc" aria-label="On this page">
                <p className="tbg-toc-title">On this page</p>
                <ol>
                  <li>
                    <a href="#method">How we studied the market</a>
                  </li>
                  <li>
                    <a href="#market-map">Who ships which bots</a>
                  </li>
                  <li>
                    <a href="#screens">How exchanges sell bots</a>
                  </li>
                  <li>
                    <a href="#bot-types">Bot types vs AI agents</a>
                  </li>
                  <li>
                    <a href="#research">What research says about profits</a>
                  </li>
                  <li>
                    <a href="#dex">DEX bots and AI agents</a>
                  </li>
                  <li>
                    <a href="#idx">What to do on IDX Exchange</a>
                  </li>
                  <li>
                    <a href="#faq">Trading bots FAQ</a>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        <section id="method" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">How we studied the market</h2>
              <p className="ap-copy">
                This page is a market study, not a tip sheet. We compared
                official bot product surfaces on major exchanges, then
                cross-checked public research and social discussion about
                profitability and scams.
              </p>
            </header>
            <div className="tbg-grid-2">
              <div className="tbg-card">
                <h3>Primary sources</h3>
                <p>
                  Live bot marketplaces and marketing pages on Binance, OKX,
                  Bybit, and Bitget — including Spot Grid, Futures Grid, DCA,
                  arbitrage, and bot copy trading UIs.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Secondary research</h3>
                <p>
                  Independent fee/bot comparisons, Bloomberg coverage of AI
                  trading contests, public Hyperliquid vault aggregates, and
                  Reddit threads on AI-bot scams and “agent washing.”
                </p>
              </div>
            </div>
            <div className="tbg-callout">
              <p>
                We treat marketplace ROI cards as marketing surfaces, not proof.
                When public datasets disagree with a product page, we trust the
                dataset — and we say so below.
              </p>
            </div>
          </div>
        </section>

        <section id="market-map" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Who ships which bots in 2027</h2>
              <p className="ap-copy">
                Built-in trading bots are standard on large CEXes. Names differ,
                but the menu is similar: grids, DCA/martingale, some funding
                arbitrage, and ways to copy someone else’s bot.
              </p>
            </header>
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th scope="col">Venue</th>
                    <th scope="col">Strategy bots (typical)</th>
                    <th scope="col">Copy / social layer</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKET_MAP.map((row) => (
                    <tr key={row.exchange}>
                      <td>{row.exchange}</td>
                      <td>{row.bots}</td>
                      <td>{row.copy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ap-note" style={{ marginTop: "1rem" }}>
              Most venues charge normal trading fees on every bot fill rather
              than a separate “bot subscription.” Futures bots also pay funding
              and can liquidate.
            </p>
          </div>
        </section>

        <section id="screens" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">How exchanges sell bots in 2027</h2>
              <p className="ap-copy">
                Live product captures from Binance, OKX, Bybit, and Bitget —
                bot-type tabs, ROI/PNL cards, and one-click copy. High green
                numbers are marketing, not a guarantee for your account.
              </p>
            </header>

            <div className="tbg-shot-grid">
              <Figure
                src={`${IMG}/binance-spot-grid-trading-bots-marketplace-2027.webp`}
                alt="Binance Spot Grid trading bots marketplace with copyable HYPE and BNB grid strategies showing PNL and ROI"
                caption="Binance Trading Bots marketplace — Spot Grid tab with Copy buttons, ROI, runtime, and minimum investment."
                priority
              />
              <Figure
                src={`${IMG}/binance-futures-grid-trading-bots-marketplace-2027.webp`}
                alt="Binance Futures Grid trading bots marketplace showing leveraged perpetual grid bots with copy buttons"
                caption="Same Binance marketplace on Futures Grid — perpetual grids with leverage filters (for example 5–10x) and copyable strategies."
              />
              <Figure
                src={`${IMG}/okx-spot-grid-trading-bots-marketplace-2027.webp`}
                alt="OKX Bot Marketplace Spot grid strategies for ETH and BTC with PnL percent and max drawdown"
                caption="OKX Bot Marketplace — Spot grid cards with PnL%, runtime, and 7-day max drawdown. Separate tabs cover Futures grid, DCA, and Smart portfolio."
              />
              <Figure
                src={`${IMG}/bybit-futures-grid-bot-copy-trading-leaderboard-2027.webp`}
                alt="Bybit Futures Grid bot copy trading leaderboard ranked by ROI with Copy For Free buttons"
                caption="Bybit bot rankings — Futures Grid and Martingale leaders with multi-year running times, ROI, P&L, and Copy For Free."
              />
              <Figure
                src={`${IMG}/bitget-bot-copy-trading-futures-grid-elite-2027.webp`}
                alt="Bitget Bot copy trading page for futures grid elite bots with ROI PnL and drawdown filters"
                caption="Bitget Bot copy trading — sync elite bot parameters, with futures grid filters for ROI, PnL, copiers, and drawdown."
              />
            </div>
          </div>
        </section>

        <section id="bot-types" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Bot types vs AI agents</h2>
              <p className="ap-copy">
                Marketing blurs labels. Classify systems by how the trade
                decision is made — not by whether the landing page says “AI.”
                For the fee, funding, and liquidation math on grids, see{" "}
                <Link to={GRID_LOSSES_GUIDE_URL}>why grid bots lose money</Link>
                .
              </p>
            </header>
            <div className="tbg-grid-2">
              {BOT_TYPES.map((item) => (
                <div className="tbg-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">What research says about bot profits</h2>
              <p className="ap-copy">
                Different teams, different datasets, same broad finding:
                automation is easy to launch; verified retail edge after fees is
                rare. Here is how several independent sources line up.
              </p>
            </header>
            <div className="tbg-grid-2">
              <div className="tbg-card">
                <h3>Bloomberg — AI trading contests</h3>
                <p>
                  Coverage of Wall Street-style AI trading contests found most
                  models lost money, overtraded, and disagreed when given the
                  same brief. Contests are not the same as live CEX grids, but
                  they undercut the “agents trade better unsupervised” pitch.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Neutralis — Hyperliquid user vaults</h3>
                <p>
                  Neutralis Insights analyzed 9,470 public Hyperliquid user
                  vaults (Nov 2026). Of vaults with non-zero PnL, about 74% were
                  losing; median PnL was roughly −$152. Winning vaults’ gains
                  were far smaller than losers’ losses in aggregate — a hard
                  check on copy-trading leaderboards.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Bitquery — vault depositors</h3>
                <p>
                  Bitquery’s depositor study found about 64% of wallets that put
                  money into Hyperliquid user vaults were down, while the
                  exchange’s own HLP product showed a different depositor
                  outcome. Venue-run strategies and retail copy vaults are not
                  the same risk.
                </p>
              </div>
              <div className="tbg-card">
                <h3>IC3 / arXiv — DeFi “investment agents”</h3>
                <p>
                  “Paper Agents, Paper Gains” surveyed AI-tagged crypto projects
                  and measured Solana agent treasuries covering 925,323 holders.
                  Aggregate user PnL collapsed from multi-billion paper peaks to
                  about −$191.7M; many “agents” lacked clear autonomous
                  execution. Token hype ≠ trading edge.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Does It Pay? — bot evidence review</h3>
                <p>
                  The Does It Pay? trading-bots brief compiles fee math and
                  public studies (including Hyperliquid AI-agent samples that
                  were not profitable as a group). Useful as a skeptical map of
                  claims vs measurable results.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Scam pattern on social</h3>
                <p>
                  Reddit and scam boards still fill with Telegram “AI bots” that
                  show fake profits, then demand gift cards or extra “withdrawal
                  fees.” Real exchange bots keep funds in your exchange account
                  — they do not ask for seed phrases.
                </p>
              </div>
            </div>
            <p className="ap-copy" style={{ marginTop: "1.5rem" }}>
              Product taxonomy still matters. Independent comparisons (Kevin Wu;
              Boxmining) separate rule bots, copy trading, and marketed AI
              agents — the same split we use above. Official academy pages
              (Bitget and peers) explain how bot copy works; they are not
              performance guarantees.
            </p>
            <ul className="tbg-sources">
              <li>
                <a
                  href="https://www.bloomberg.com/news/articles/2026-05-06/ai-bots-auditioning-for-wall-street-trading-are-mostly-losing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bloomberg — AI bots mostly losing in trading contests
                </a>
              </li>
              <li>
                <a
                  href="https://neutralis.finance/insights/hyperliquid-vaults-copy-trading-performance"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Neutralis Insights — Hyperliquid vaults: why do 3 in 4 lose?
                </a>
              </li>
              <li>
                <a
                  href="https://bitquery.io/investigations/hyperliquid-vaults-depositors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bitquery — Hyperliquid vault depositors study
                </a>
              </li>
              <li>
                <a
                  href="https://arxiv.org/pdf/2605.29174"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  arXiv — Paper Agents, Paper Gains (DeFi investment agents)
                </a>
              </li>
              <li>
                <a
                  href="https://doesitpay.org/trading-bots/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Does It Pay? — AI and automated trading bots evidence brief
                </a>
              </li>
              <li>
                <a
                  href="https://kevin-wu.org/en/exchange-trading-bots-comparison-en/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kevin Wu — exchange trading bots comparison (grids, DCA, fees)
                </a>
              </li>
              <li>
                <a
                  href="https://boxmining.com/ai-trading-agent-vs-bot-vs-copy-trading/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Boxmining — AI agent vs bot vs copy trading
                </a>
              </li>
              <li>
                <a
                  href="https://www.bitget.com/academy/bitget-bot-copy-trading-introduction"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bitget Academy — bot copy trading introduction
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section id="dex" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">DEX trading bots and AI agents</h2>
              <p className="ap-copy">
                Perp DEXes rarely ship a Binance-sized consumer bot supermarket.
                Automation more often means APIs, open-source bots, or
                installable modules — including AI agents with explicit wallet
                permissions on stacks like Orderly.
              </p>
            </header>
            <Figure
              src={`${IMG}/orderly-network-starchild-ai-trading-agent-module-2027.webp`}
              alt="Orderly Network blog about the Starchild AI trading agent module on the Builders Marketplace"
              caption="Orderly Network — Starchild module positions an in-DEX AI agent with trader-set wallet policy on the Builders Marketplace (IDX runs on Orderly liquidity)."
            />
            <div className="tbg-callout">
              <p>
                For wallet-funded perps, the hard problems stay human: leverage,
                liquidation, funding, and whether any automation is allowed to
                trade without caps. An agent with a sandboxed policy is still
                not a profit guarantee.
              </p>
            </div>
          </div>
        </section>

        <section id="idx" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">What to do on IDX Exchange</h2>
              <p className="ap-copy">
                Use this study to spot hype. Then build trading habits on a real
                perp interface before you trust any bot or agent with size.
              </p>
            </header>
            <div className="tbg-grid-2">
              <div className="tbg-card">
                <h3>1. Learn the mechanics</h3>
                <p>
                  Maker/taker fees, funding, and liquidation matter more than a
                  bot’s ROI badge. Start with the{" "}
                  <Link to="/fees">IDX fees page</Link> and the{" "}
                  <a
                    href={`${DOCS_URL}/idx-exchange`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    exchange docs
                  </a>
                  .
                </p>
              </div>
              <div className="tbg-card">
                <h3>2. Practice with demo USDC</h3>
                <p>
                  Walk through connect → demo → first trade without mainnet
                  capital. Guide:{" "}
                  <a
                    href={DOCS_EXCHANGE_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Demo Account & Test USDC
                  </a>
                  .
                </p>
              </div>
              <div className="tbg-card">
                <h3>3. Build your own bot via IDX API</h3>
                <p>
                  Skip marketplace copy cards if you already have rules. Use
                  market data and your own strategy through the{" "}
                  <a
                    href={DOCS_EXCHANGE_API_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    IDX Exchange API
                  </a>
                  , then create keys in{" "}
                  <Link to={API_KEYS_URL}>Portfolio → API keys</Link>. You still
                  own leverage, funding, and liquidation risk.
                </p>
              </div>
            </div>
            <div className="ex-actions" style={{ marginTop: "1.75rem" }}>
              <Link className="ex-btn ex-btn-primary" to={FUTURES_URL}>
                Trade on IDX Futures
              </Link>
              <a
                className="ex-btn ex-btn-ghost"
                href={DOCS_EXCHANGE_API_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open API docs
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="ap-section ap-dark">
          <div className="ex-wrap">
            <div className="ap-faq-block">
              <header className="ap-section-intro">
                <h2 className="ap-h2">Crypto trading bots FAQ</h2>
                <p className="ap-copy">
                  Straight answers for the searches that usually land on this
                  topic.
                </p>
              </header>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
