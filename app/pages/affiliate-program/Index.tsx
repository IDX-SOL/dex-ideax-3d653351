import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Link2, TrendingUp, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AffiliateConnectCta } from "@/components/affiliate/AffiliateConnectCta";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { DOCS_URL, FEES_URL, FUTURES_URL } from "@/config/exchange/urls";
import { usePageSEO } from "@/hooks/usePageSEO";
import { getFaqPageStructuredData } from "@/utils/seo";
import { renderSEOTags } from "@/utils/seo-tags";
import "@/styles/affiliate-program.css";
import "@/styles/home-faq.css";

const TRACKS: {
  label: string;
  title: string;
  body: string;
  applyLink?: boolean;
}[] = [
  {
    label: "Start now",
    title: "Earn on your link",
    body: "Share your referral code or link and earn on direct referred trades at the standard rate.",
  },
  {
    label: "By application",
    title: "Build a network",
    body: "Apply for higher allocation or network share settings. Configure unlocks after approval; your direct link still earns until then.",
    applyLink: true,
  },
];

const STEPS: {
  title: string;
  body: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Connect wallet",
    body: "Connect above to open the affiliate dashboard.",
    Icon: Wallet,
  },
  {
    title: "Share your code",
    body: "Copy your referral code or link. A code can unlock after you trade, or the team can issue one after review.",
    Icon: Link2,
  },
  {
    title: "Earn or apply",
    body: "Earn on referred trades. Apply if you want network controls or a custom allocation.",
    Icon: TrendingUp,
  },
];

const COMMISSION_ROWS = [
  {
    topic: "What you earn",
    fact: "Share of trading fees from referred volume at the standard referral rate",
  },
  {
    topic: "Settlement",
    fact: "Daily into your trading account",
  },
  {
    topic: "Withdraw",
    fact: "Portfolio → Assets",
  },
  {
    topic: "Network share",
    fact: "Unlocks after approval",
  },
];

const FAQS = [
  {
    question: "What is the IDX Exchange affiliate program?",
    answer:
      "You earn a share of trading fees from traders who use your referral code. By default that covers your direct referrals. Network share settings are optional and unlock after approval.",
  },
  {
    question: "Who can join?",
    answer:
      "Creators, communities, and traders with an engaged audience. Connect a wallet to start. Use the application form for network unlock or a partnership review.",
  },
  {
    question: "How do I get my referral code?",
    answer:
      "Connect your wallet to open the affiliate dashboard. A code may unlock after you trade. Apply if you need a code issued or a higher allocation.",
  },
  {
    question: "How do traders use my code?",
    answer:
      "Traders connect on IDX Exchange and enter your code under Enter code on the affiliate dashboard. Traders who bind a code can get fee rebates on their trades.",
  },
  {
    question: "How is commission calculated?",
    answer:
      "Commission is a share of the trading fees from trades made with your code, at the standard referral rate. Network splits only apply after your allocation is unlocked.",
  },
  {
    question: "Can I share commission with my network?",
    answer:
      "Not on the default rate. Apply or message @IDX_Official so the team can raise your allocation. Until then, your direct referral link still earns.",
  },
  {
    question: "Where does the revenue come from?",
    answer:
      "From trading fees on referred trades on IDX Exchange. A portion of those fees is allocated to the referral program.",
  },
  {
    question: "How do I get paid?",
    answer:
      "Commissions settle daily into your trading account. Withdraw from Portfolio → Assets like any other balance.",
  },
];

export default function AffiliateProgramIndex() {
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const { tags, pageTitle } = usePageSEO("IDX Exchange Affiliate Program");
  const faqLd = getFaqPageStructuredData(FAQS);

  // Always open at the hero. Strip leftover #apply from gate/old links;
  // Apply scroll only happens from the CTA click handler.
  useEffect(() => {
    if (hash) {
      navigate({ pathname, hash: "" }, { replace: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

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
              <p className="ap-kicker">Affiliate program</p>
              <h1 className="ap-h1">IDX Exchange Affiliate Program</h1>
              <p className="ap-copy">
                Share your referral code and earn ongoing commission on trading
                fees from traders you refer — for as long as they trade with
                your code.
              </p>
              <div className="ex-actions">
                <AffiliateConnectCta />
              </div>
              <p className="ap-note">
                Prefer the full walkthrough?{" "}
                <a
                  href={`${DOCS_URL}/idx-exchange/affiliate`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the affiliate guide
                </a>
                . Also see <Link to={FEES_URL}>perpetual trading fees</Link> or{" "}
                <Link to={FUTURES_URL}>start trading</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Two ways to participate</h2>
              <p className="ap-copy">
                Start with your direct link, or apply if you want to build a
                network.
              </p>
            </header>
            <div className="ap-tracks">
              {TRACKS.map((track) => (
                <article className="ap-track" key={track.title}>
                  <p className="ap-track-label">{track.label}</p>
                  <h3>{track.title}</h3>
                  <p>{track.body}</p>
                  {track.applyLink ? (
                    <p className="ap-note">
                      <a href="#apply">Apply below</a>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-section ap-light">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">How it works</h2>
            </header>
            <ol className="ap-steps">
              {STEPS.map((step, index) => {
                const Icon = step.Icon;
                return (
                  <li className="ap-step" key={step.title}>
                    <span className="ap-step-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="ap-step-title-row">
                      <span className="ap-step-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <strong>{step.title}</strong>
                    </div>
                    <span className="ap-step-body">{step.body}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <header className="ap-section-intro">
              <h2 className="ap-h2">Commission</h2>
              <p className="ap-copy">
                How payouts work on referred trades — no guesswork on settlement
                or withdrawal.
              </p>
            </header>
            <dl className="ap-facts">
              {COMMISSION_ROWS.map((row) => (
                <div className="ap-fact" key={row.topic}>
                  <dt>{row.topic}</dt>
                  <dd>{row.fact}</dd>
                </div>
              ))}
            </dl>
            <p className="ap-note">
              Traders who bind a code can get fee rebates. Network share
              settings unlock after approval. Commission is a share of{" "}
              <Link to={FEES_URL}>IDX Exchange trading fees</Link>.
            </p>
          </div>
        </section>

        <section className="ap-section ap-light">
          <div className="ex-wrap">
            <div className="ap-apply-panel">
              <InquiryForm
                id="apply"
                type="affiliate"
                title="Apply for network unlock or partnership"
                description="Build a network: when people you refer share their own links, you can still earn on that volume after network unlock. Apply here for higher allocation and share settings. For a standard direct link, connect your wallet above. We follow up by email only."
                submitLabel="Submit application"
              />
            </div>
          </div>
        </section>

        <section className="ap-section ap-dark">
          <div className="ex-wrap">
            <div className="ap-faq-block">
              <header className="ap-section-intro">
                <h2 className="ap-h2">Affiliate questions</h2>
              </header>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
