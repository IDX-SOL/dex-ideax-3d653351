import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  DOCS_EXCHANGE_DEMO_URL,
  FEES_URL,
  FUTURES_URL,
  TRADING_BOTS_GUIDE_URL,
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
const GUIDE_PATH = "/guides/why-grid-bots-lose-money";
const OG_IMAGE = `https://dex.idxsolana.io${GUIDE_PATH}/binance-futures-grid-manual-settings-leverage-range-2027.webp`;
const META_TITLE_SUFFIX =
  "Why Grid Bots Lose Money: Fees, Funding, and Liquidation";
const META_DESCRIPTION =
  "Why futures grid bots lose money: round-trip fees, 8-hour funding, and liquidation inside the range. Worked math, then practice perps on IDX Exchange.";

const LEAKS = [
  {
    title: "Fees on every fill",
    body: "A grid earns the price step between a buy and a sell. It pays the exchange fee twice, once on each leg. If the step is thinner than that round trip, every completed cycle is a loss before funding.",
  },
  {
    title: "Funding while you wait",
    body: "A futures grid holds perp exposure between fills. Funding is charged on notional, often every 8 hours, not on the margin you typed in. Leverage makes the payment larger than the wallet balance suggests.",
  },
  {
    title: "Liquidation inside the range",
    body: "Each buy in a drop adds size while collateral stays put, so the liquidation price walks toward the market. The bot can be closed at the worst point and never get the rebound the grid was waiting for.",
  },
];

const MATH_ROWS = [
  ["One taker fill at 4.9 bps", "$4.90"],
  ["Taker round trip (open and close)", "$9.80"],
  ["Maker round trip at 1.9 bps each leg", "$3.80"],
  ["One funding stamp at 0.01% of notional", "$1.00"],
  ["Ten funding stamps (about 3.3 days)", "$10.00"],
];

const FAQS = [
  {
    question: "Why do grid trading bots lose money?",
    answer:
      "Three leaks stack. The grid step can be smaller than the round-trip fee, so each cycle loses. A futures grid also pays or receives funding on open notional while it waits. If price trends through the range, leverage can liquidate the position before price comes back.",
  },
  {
    question: "How small can a grid step be before fees eat it?",
    answer:
      "Before funding and spread, the step needs to be wider than two fees. On IDX crypto perps that is 9.8 bps (0.098%) if both legs are taker, or 3.8 bps if both are maker. A 0.05% step loses on every taker round trip.",
  },
  {
    question: "Do futures grid bots pay funding?",
    answer:
      "Yes, while a perp position is open at the funding timestamp. The payment is notional times the funding rate. It is separate from the trading fee. A positive rate usually means longs pay shorts, and the sign can flip while the bot is running.",
  },
  {
    question: "Can a futures grid be liquidated inside its range?",
    answer:
      "Yes. The range is where the bot places orders. The liquidation price is where margin runs out. They are not the same line. As the grid fills in one direction, size grows and liquidation can move inside the range you thought was safe.",
  },
  {
    question: "Is a spot grid safer than a futures grid?",
    answer:
      "A spot grid cannot be liquidated the way a perp can. If price leaves the range you are left holding the coin or the quote, and you can wait. A futures grid can be force-closed, so the rebound happens without you. Spot still pays fees on every fill.",
  },
  {
    question: "Where is the bot marketplace comparison?",
    answer:
      "Which exchanges ship grids, copy trading, and AI agents is a different page: the 2027 crypto trading bots vs AI agents study. This page only covers why the profit disappears.",
  },
];

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: META_TITLE_SUFFIX,
  description: META_DESCRIPTION,
  dateModified: "2026-12-16",
  datePublished: "2026-12-16",
  author: { "@type": "Organization", name: "IDX Exchange" },
  publisher: {
    "@type": "Organization",
    name: "IDX Exchange",
    url: "https://dex.idxsolana.io/",
  },
  mainEntityOfPage: `https://dex.idxsolana.io${GUIDE_PATH}/`,
  image: [OG_IMAGE],
};

export default function GridBotLossesGuideIndex() {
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
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(ARTICLE_LD)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <div className="ex-root ap-page tbg-page">
        <section className="ap-section ap-light ap-hero tbg-hero">
          <div className="ex-wrap">
            <div className="tbg-hero-grid">
              <div className="tbg-hero-copy">
                <p className="ap-kicker">Cost study · 2027</p>
                <h1 className="ap-h1">
                  Why grid bots lose money to fees, funding, and liquidation
                </h1>
                <p className="ap-lead">
                  A grid can print green cycles and still lose. This page is the
                  arithmetic: round-trip fees, funding on notional, and a
                  liquidation price that walks into the range.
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
                  Not financial advice. Figures are illustrations from published
                  fee schedules and public write-ups, not a forecast. Last
                  updated: {LAST_UPDATED}. Which products exchanges ship is
                  covered in the{" "}
                  <Link to={TRADING_BOTS_GUIDE_URL}>
                    2027 bots vs AI agents study
                  </Link>
                  .
                </p>
              </div>
              <nav className="tbg-toc" aria-label="On this page">
                <p className="tbg-toc-title">On this page</p>
                <ol>
                  <li>
                    <a href="#leaks">Three ways the profit leaks</a>
                  </li>
                  <li>
                    <a href="#math">Worked math on $10,000</a>
                  </li>
                  <li>
                    <a href="#spot-futures">Spot grid vs futures grid</a>
                  </li>
                  <li>
                    <a href="#evidence">What backtests show</a>
                  </li>
                  <li>
                    <a href="#idx">Check it on IDX</a>
                  </li>
                  <li>
                    <a href="#faq">Grid loss FAQ</a>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        <section id="leaks" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Three ways the profit leaks</h2>
              <p className="ap-copy">
                The bot is not “broken” when a cycle looks small and green. The
                loss is usually the costs the cycle card leaves out.
              </p>
            </header>
            <div className="tbg-grid-2">
              {LEAKS.map((item) => (
                <div className="tbg-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="math" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Worked math on $10,000 notional</h2>
              <p className="ap-copy">
                IDX crypto perps charge 1.9 bps to makers and 4.9 bps to takers.
                Funding below uses a common 0.01% example per 8 hours. Live
                funding changes and can flip sign.
              </p>
            </header>
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th scope="col">Cost on $10,000 notional</th>
                    <th scope="col">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {MATH_ROWS.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="tbg-callout">
              <p>
                Break-even step, before spread and funding, is two fees. That is
                0.098% if both legs take, and 0.038% if both make. A grid step
                of 0.05% loses on every taker round trip. Ten quiet funding
                stamps at 0.01% ($10) already exceed one taker round trip
                ($9.80).
              </p>
            </div>
            <p className="ap-note" style={{ marginTop: "1rem" }}>
              Fee source: the <Link to={FEES_URL}>IDX fees page</Link>. Funding
              is an illustration, not today’s rate.
            </p>
          </div>
        </section>

        <section id="spot-futures" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Spot grid vs futures grid</h2>
              <p className="ap-copy">
                Leaving the range and getting liquidated are different events.
                Pionex’s futures-grid notes make the split explicit: a spot bot
                can wait; a perp bot can be closed first.
              </p>
            </header>
            <figure className="tbg-figure tbg-figure--form">
              <img
                src="/guides/why-grid-bots-lose-money/binance-futures-grid-manual-settings-leverage-range-2027.webp"
                alt="Binance futures grid manual settings with Neutral, Long, and Short, a price range, grid count, 10x leverage, and estimated liquidation prices"
                width="800"
                height="1220"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="tbg-caption">
                Binance futures grid, manual mode. Direction, price range, and
                leverage sit next to estimated liquidation prices. Those
                liquidation lines are not the same as the range edges.
              </figcaption>
            </figure>
            <figure className="tbg-diagram">
              <svg
                viewBox="0 0 640 280"
                role="img"
                aria-labelledby="liq-diagram-title liq-diagram-desc"
              >
                <title id="liq-diagram-title">
                  Grid range with liquidation inside it
                </title>
                <desc id="liq-diagram-desc">
                  A price path falls through a grid range and crosses a
                  liquidation line before the lower edge.
                </desc>
                <rect width="640" height="280" rx="12" fill="#0b0e11" />
                <text
                  x="24"
                  y="36"
                  fill="#d4d4d8"
                  fontSize="15"
                  fontFamily="inherit"
                >
                  Futures grid: liquidation can sit inside the range
                </text>
                <rect
                  x="150"
                  y="58"
                  width="300"
                  height="168"
                  fill="rgba(16,185,129,0.12)"
                  stroke="#10b981"
                />
                <text
                  x="462"
                  y="74"
                  fill="#a1a1aa"
                  fontSize="13"
                  fontFamily="inherit"
                >
                  Upper range
                </text>
                <text
                  x="462"
                  y="222"
                  fill="#a1a1aa"
                  fontSize="13"
                  fontFamily="inherit"
                >
                  Lower range
                </text>
                <line
                  x1="150"
                  y1="150"
                  x2="450"
                  y2="150"
                  stroke="#f87171"
                  strokeDasharray="6 4"
                  strokeWidth="2"
                />
                <text
                  x="462"
                  y="154"
                  fill="#f87171"
                  fontSize="13"
                  fontFamily="inherit"
                >
                  Liquidation
                </text>
                <polyline
                  fill="none"
                  stroke="#e4e4e7"
                  strokeWidth="2.5"
                  points="170,78 230,96 280,88 330,130 390,168 430,210"
                />
                <circle cx="390" cy="168" r="4" fill="#f87171" />
              </svg>
              <figcaption className="tbg-caption">
                Original diagram, not an exchange screen. Orders live between
                the range lines. A leveraged futures grid can be closed at the
                dashed line, before price reaches the bottom of the range.
              </figcaption>
            </figure>
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th scope="col">What happens</th>
                    <th scope="col">Spot grid</th>
                    <th scope="col">Futures grid</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Price leaves the range</td>
                    <td>You hold coin or quote and can wait</td>
                    <td>Open perp exposure continues</td>
                  </tr>
                  <tr>
                    <td>Price returns</td>
                    <td>The grid can resume</td>
                    <td>Only if the position was not liquidated</td>
                  </tr>
                  <tr>
                    <td>Forced close</td>
                    <td>No liquidation on a plain spot grid</td>
                    <td>Margin can run out inside the range</td>
                  </tr>
                  <tr>
                    <td>Extra carry cost</td>
                    <td>Fees and spread</td>
                    <td>Fees, spread, and funding on notional</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tbg-callout">
              <p>
                A rough leverage check, ignoring maintenance margin and fees: if
                notional is 10 times margin, about a 10% adverse move from the
                average entry wipes the margin. At 5 times, about 20%. Kevin
                Wu’s 2026 grid notes use that sketch; Bybit and OKX both warn
                that high leverage plus an adverse move is how futures grids get
                liquidated.
              </p>
            </div>
          </div>
        </section>

        <section id="evidence" className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">What backtests show</h2>
              <p className="ap-copy">
                These are other people’s tests, with their own limits. They
                agree on the shape of the loss, not on a number you should
                expect.
              </p>
            </header>
            <div className="tbg-grid-2">
              <div className="tbg-card">
                <h3>Fees scale with rungs</h3>
                <p>
                  TerminalGremlin’s rung study found a 120-rung futures grid
                  gave up about 14–15% of takings to fees. More lines mean more
                  fills, not more edge, once the step is near the fee.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Leverage cuts the rebound</h3>
                <p>
                  Afonya Labs’ futures grid backtest (14 tickers, funding and
                  fees included) saw no liquidations at 1x, then a rising share
                  as leverage climbed. At 5x in the 2021–2023 window, more than
                  half of entries went to zero. The same paths on spot were
                  still alive for the bounce. It is a backtest, not a live
                  promise.
                </p>
              </div>
              <div className="tbg-card">
                <h3>Funding is a second bill</h3>
                <p>
                  In that same test, 1x futures trailed spot by roughly the
                  funding bill: about 8% of capital over three years in one
                  window and 5% in the next. The grid did not have to be
                  liquidated to lose the carry.
                </p>
              </div>
              <div className="tbg-card">
                <h3>A backtest without fees can flip sign</h3>
                <p>
                  Voiddo’s fee-line note: a grid step that looks profitable
                  before costs can be a loss on every cycle once two fees and
                  the spread are put back in. Leaderboard ROI that ignores this
                  is a marketing number.
                </p>
              </div>
            </div>
            <ul className="tbg-sources">
              <li>
                <a
                  href="https://kevin-wu.org/en/grid-trading-explained-en/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kevin Wu — what grid trading is, and when it loses (2026)
                </a>
              </li>
              <li>
                <a
                  href="https://www.pionex.com/blog/futures-grid/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pionex — spot grid vs futures grid, funding, liquidation
                </a>
              </li>
              <li>
                <a
                  href="https://botrader.net/guides/futures-grid-leverage-liquidation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Botrader — why a grid’s liquidation price moves
                </a>
              </li>
              <li>
                <a
                  href="https://perpcost.com/blog/crypto-trading-bot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PerpCost — bot fill cost and break-even spacing
                </a>
              </li>
              <li>
                <a
                  href="https://terminalgremlin.com/lab/grid-rungs/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TerminalGremlin — more rungs, more fee drag
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section id="idx" className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Check the costs on IDX</h2>
              <p className="ap-copy">
                Read the fee, then watch a small position through a funding
                timestamp on demo USDC before you size anything a bot would
                hold.
              </p>
            </header>
            <div className="tbg-grid-2">
              <div className="tbg-card">
                <h3>1. Use the live fee, not a screenshot</h3>
                <p>
                  Crypto perps start at 1.9 bps maker and 4.9 bps taker. Confirm
                  the schedule on the <Link to={FEES_URL}>fees page</Link>. A
                  bot does not get a separate, cheaper rate.
                </p>
              </div>
              <div className="tbg-card">
                <h3>2. Practice the carry</h3>
                <p>
                  Open a tiny demo position and see funding hit the balance.
                  Guide:{" "}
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
            </div>
            <div className="ex-actions" style={{ marginTop: "1.75rem" }}>
              <Link className="ex-btn ex-btn-primary" to={FUTURES_URL}>
                Trade on IDX Futures
              </Link>
              <Link className="ex-btn ex-btn-ghost" to={FEES_URL}>
                Open the fee schedule
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" className="ap-section ap-dark">
          <div className="ex-wrap">
            <div className="ap-faq-block">
              <header className="ap-section-intro">
                <h2 className="ap-h2">Grid loss FAQ</h2>
              </header>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
