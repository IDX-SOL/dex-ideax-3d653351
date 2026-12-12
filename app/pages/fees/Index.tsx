import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Layers, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { DOCS_URL, FUTURES_URL } from "@/config/exchange/urls";
import { usePageSEO } from "@/hooks/usePageSEO";
import { getFaqPageStructuredData } from "@/utils/seo";
import { renderSEOTags } from "@/utils/seo-tags";
import "@/styles/affiliate-program.css";
import "@/styles/fees-page.css";
import "@/styles/home-faq.css";

const LAST_UPDATED = "December 12, 2026";

const IDX_SCHEDULE = [
  {
    market: "Crypto perpetuals",
    maker: "1.9 bps (0.019%)",
    taker: "4.9 bps (0.049%)",
  },
  {
    market: "RWA perpetuals",
    maker: "0 bps (0%)",
    taker: "4.9 bps (0.049%)",
  },
];

const BASE_TIER_CRYPTO = [
  {
    name: "IDX Exchange",
    maker: "1.9",
    taker: "4.9",
    source: null as string | null,
    highlight: true,
  },
  {
    name: "Binance Futures",
    maker: "2.0",
    taker: "5.0",
    source: "https://www.binance.com/en/fee/futureFee",
    highlight: false,
  },
  {
    name: "OKX",
    maker: "2.0",
    taker: "5.0",
    source: "https://www.okx.com/fees",
    highlight: false,
  },
  {
    name: "Bybit",
    maker: "2.0",
    taker: "5.5",
    source: "https://www.bybit.com/en/fee/futures",
    highlight: false,
  },
  {
    name: "Hyperliquid",
    maker: "1.5",
    taker: "4.5",
    source: "https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees",
    highlight: false,
  },
  {
    name: "dYdX v4",
    maker: "1.0",
    taker: "5.0",
    source: "https://docs.dydx.xyz/costs-rewards/fees",
    highlight: false,
  },
  {
    name: "Drift",
    maker: "-0.25",
    taker: "6.0",
    source: "https://docs.drift.trade/trading/fees",
    highlight: false,
  },
  {
    name: "Jupiter Perps",
    maker: "6.0",
    taker: "6.0",
    source: "https://docs.jup.ag/user-docs/trade/perps/fees",
    highlight: false,
  },
];

const EXPLAINERS: {
  title: string;
  body: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Maker",
    body: "An order that rests in the order book and adds liquidity. Makers pay the maker rate: 1.9 bps on crypto perps and 0 bps on RWA perps.",
    Icon: Layers,
  },
  {
    title: "Taker",
    body: "An order that fills against resting liquidity right away, such as a market order. Takers pay 4.9 bps on both crypto and RWA perps.",
    Icon: Zap,
  },
  {
    title: "Funding",
    body: "A periodic payment between long and short positions that keeps the perp price close to the index. It is not a trading fee.",
    Icon: BookOpen,
  },
];

const FAQS = [
  {
    question: "What is the difference between maker and taker fees?",
    answer:
      "A maker order rests in the order book and adds liquidity. A taker order fills against resting liquidity right away, such as a market order. Crypto perps charge 1.9 bps to makers and 4.9 bps to takers. RWA perps charge makers 0 bps.",
  },
  {
    question: "How is the fee calculated?",
    answer:
      "The fee is the fee rate multiplied by the notional value of each filled order (size times price). For example, a $10,000 taker fill on crypto perps at 4.9 bps pays $4.90.",
  },
  {
    question: "Why do RWA perpetuals have a 0% maker fee?",
    answer:
      "RWA perpetuals have a 0 bps maker rate, so resting orders on those markets pay no maker fee. Taker orders on RWA perps pay 4.9 bps (0.049%).",
  },
  {
    question: "Are funding payments the same as trading fees?",
    answer:
      "No. Funding is a periodic payment between long and short positions that keeps the perp price close to the index. It is separate from the maker and taker fee on each trade.",
  },
  {
    question: "Can I get custom rates?",
    answer:
      "Traders at $5M+ monthly volume can request custom per-wallet rates using the form on this page. Share your public wallet address and expected monthly volume.",
  },
  {
    question: "Where can I see my live fee rate?",
    answer:
      "After you connect your wallet, open Portfolio and then Fee tier. It shows your maker and taker rates based on your recent volume.",
  },
];

export default function FeesIndex() {
  const { pathname, hash } = useLocation();
  const { tags, pageTitle } = usePageSEO("IDX Exchange Perpetual Trading Fees");
  const faqLd = getFaqPageStructuredData(FAQS);

  // Footer/nav to /fees keeps SPA scroll from the previous page — reset to top
  // unless landing on #vip-request (hero CTA).
  useEffect(() => {
    if (hash === "#vip-request") {
      document
        .getElementById("vip-request")
        ?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <>
      {renderSEOTags(tags, pageTitle)}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>
      <div className="ex-root ap-page">
        <section className="ap-section ap-light ap-hero">
          <div className="ex-wrap">
            <div className="ap-hero-inner">
              <p className="ap-kicker">Trading fees</p>
              <h1 className="ap-h1">IDX Exchange Perpetual Trading Fees</h1>
              <p className="ap-copy">
                Crypto perpetuals start at 1.9 bps maker and 4.9 bps taker,
                below the base tiers of Binance, OKX, and Bybit. RWA perpetuals
                have no maker fee.
              </p>
              <div className="ex-actions">
                <Link className="ex-btn ex-btn-primary" to={FUTURES_URL}>
                  Start trading
                </Link>
                <a className="ex-btn ex-btn-ghost" href="#vip-request">
                  VIP rates
                </a>
              </div>
              <p className="ap-note">
                Prefer the full walkthrough?{" "}
                <a
                  href={`${DOCS_URL}/idx-exchange/fees`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the fees guide
                </a>
                . Last updated: {LAST_UPDATED}.
              </p>
            </div>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Current fee schedule</h2>
              <p className="ap-copy">
                These are the base rates for every account. Your live rate can
                change with your fee tier.
              </p>
            </header>
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th scope="col">Market</th>
                    <th scope="col">Maker</th>
                    <th scope="col">Taker</th>
                  </tr>
                </thead>
                <tbody>
                  {IDX_SCHEDULE.map((row) => (
                    <tr key={row.market}>
                      <td>{row.market}</td>
                      <td>{row.maker}</td>
                      <td>{row.taker}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ap-note">
              One basis point (bp) is 0.01%. Fees apply to the notional value of
              each filled order, so a $10,000 taker fill on crypto perps pays
              $4.90.
            </p>
          </div>
        </section>

        <section className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Maker, taker, and funding</h2>
            </header>
            <ol className="ap-steps">
              {EXPLAINERS.map((item, index) => {
                const Icon = item.Icon;
                return (
                  <li className="ap-step" key={item.title}>
                    <span className="ap-step-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="ap-step-title-row">
                      <span className="ap-step-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <strong>{item.title}</strong>
                    </div>
                    <span className="ap-step-body">{item.body}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">How the base tiers compare</h2>
              <p className="ap-copy">
                Base-tier crypto perpetual rates, in basis points, from each
                exchange&apos;s official fee page. Competitors change their fees
                and offer VIP and token discounts, so check the linked page
                before you rely on these numbers.
              </p>
            </header>
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th scope="col">Exchange</th>
                    <th scope="col">Maker (bps)</th>
                    <th scope="col">Taker (bps)</th>
                    <th scope="col">Official fee page</th>
                  </tr>
                </thead>
                <tbody>
                  {BASE_TIER_CRYPTO.map((row) => (
                    <tr
                      key={row.name}
                      className={
                        row.highlight ? "fp-table-highlight" : undefined
                      }
                    >
                      <td>{row.name}</td>
                      <td>{row.maker}</td>
                      <td>{row.taker}</td>
                      <td>
                        {row.source ? (
                          <a
                            href={row.source}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View source
                          </a>
                        ) : (
                          "This page"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ap-note">
              On crypto perps, our base tier is below Binance, OKX, and Bybit on
              both maker and taker.
            </p>
          </div>
        </section>

        <section id="vip-request" className="ap-section ap-light">
          <div className="ex-wrap">
            <div className="fp-vip-block">
              <header className="ap-section-intro">
                <h2 className="ap-h2">VIP and high-volume rates</h2>
                <p className="ap-copy">
                  Traders at $5M+ monthly volume can request custom per-wallet
                  maker and taker rates. Tell us your public wallet and expected
                  volume — we review each request individually.
                </p>
              </header>
              <div className="ap-apply-panel">
                <InquiryForm
                  type="whale"
                  title="Request custom rates"
                  description="Share your public wallet address, expected monthly volume, and an email we can reply to."
                  submitLabel="Send request"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <div className="ap-faq-block">
              <header className="ap-section-intro">
                <h2 className="ap-h2">Fee questions</h2>
              </header>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
