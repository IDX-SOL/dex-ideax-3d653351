import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FEES_URL, SITE_URL } from "@/config/exchange/urls";
import "@/styles/home-faq.css";

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "What is IDX Exchange?",
    answer:
      "IDX Exchange is a non-custodial perpetual futures platform. You trade crypto perps from your own wallet, with shared liquidity, cross-chain deposits, and up to 100x leverage on supported markets.",
  },
  {
    question: "How does IDX Exchange fit the IDX ecosystem?",
    answer: (
      <>
        IDX Exchange is the trading product. Launchlab, Tools, and Wallet are
        separate products in the same stack — launch, automate, custody, and
        trade without switching brands. See the full ecosystem on{" "}
        <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
          idxsolana.io
        </a>
        .
      </>
    ),
  },
  {
    question: "Is it non-custodial?",
    answer:
      "Yes. IDX Exchange never holds your private keys. You approve each deposit, trade, and withdrawal in your own wallet, so you are responsible for keeping that wallet secure.",
  },
  {
    question: "How do I start trading?",
    answer:
      "Connect a compatible wallet, enable trading once for that wallet, deposit collateral, then open a market on Futures. The Portfolio page shows your balances and open positions.",
  },
  {
    question: "What can I deposit as collateral?",
    answer:
      "Open Portfolio and then Assets to see the chains and tokens you can deposit from. The deposit screen always shows the options that are available to you.",
  },
  {
    question: "How much leverage can I use, and what are the risks?",
    answer:
      "Leverage goes up to 100x on supported markets, and the limit varies by symbol. Higher leverage makes liquidation more likely in volatile markets, so size positions with your own risk limits.",
  },
  {
    question: "What are the fees?",
    answer: (
      <>
        See the current fee schedule on the <Link to={FEES_URL}>fees page</Link>
        .
      </>
    ),
  },
];

export default function HomeFaq() {
  return (
    <section className="ex-home-faq" id="faq" aria-labelledby="home-faq-title">
      <div className="ex-home-faq__inner">
        <header className="ex-home-faq__header">
          <h2 className="ex-home-faq__title" id="home-faq-title">
            Frequently asked questions
          </h2>
        </header>
        <FaqAccordion items={FAQS} />
      </div>
    </section>
  );
}
