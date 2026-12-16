/** First-response article HTML for the 2027 bots guide (no-JS crawlers). */

export const TRADING_BOTS_GUIDE_PATH =
  "/guides/crypto-trading-bots-vs-ai-agents-2027";

const GUIDE_SEO_INNER_HTML = `
      <h1>Crypto trading bots vs AI agents: do they make money in 2027?</h1>
      <p>Market study · 2027. A market study of strategy bots, copy trading, and AI agents on Binance, OKX, Bybit, Bitget, and Orderly — with real product screenshots, public research, and an honest read on profits. Not financial advice. Last updated December 16, 2026.</p>
      <h2>How we studied the market</h2>
      <p>This page is a market study, not a tip sheet. We compared official bot product surfaces on Binance, OKX, Bybit, and Bitget — Spot Grid, Futures Grid, DCA, arbitrage, and bot copy trading — then cross-checked public research on profitability and scams. Marketplace ROI cards are marketing, not proof.</p>
      <h2>Who ships which bots in 2027</h2>
      <p>Built-in trading bots are standard on large exchanges: grids, DCA and martingale, some funding arbitrage, and ways to copy someone else’s bot. Binance ships Spot Grid, Futures Grid, Futures DCA, and arbitrage, with copy from marketplace cards. OKX adds a bot marketplace and signal marketplace. Bybit ranks futures grid and martingale bots with copy. Bitget has dedicated bot copy trading. Most venues charge normal trading fees on every bot fill. Futures bots also pay funding and can liquidate.</p>
      <h2>How exchanges sell bots in 2027</h2>
      <p>Live product captures from Binance, OKX, Bybit, and Bitget show bot-type tabs, ROI and PnL cards, and one-click copy. High green numbers are marketing, not a guarantee for your account.</p>
      <h2>Bot types vs AI agents</h2>
      <p>Grid bots place buy and sell ladders inside a range and fail when price trends out. DCA bots buy on a schedule and do not reverse a downtrend. Martingale bots buy more as price falls and can exhaust capital. Funding or spot–perp arb is not risk-free. Copy trading inherits the leader’s leverage, fees, and drawdowns. An AI agent is often a rule bot with a chat label; real agents still need hard risk limits, and public contests often lose money.</p>
      <h2>What research says about bot profits</h2>
      <p>Automation is easy to launch. A verified retail edge after fees is rare. Bloomberg’s coverage of AI trading contests found most models lost money and overtraded. Neutralis Insights (November 2026) found about 74% of Hyperliquid user vaults with non-zero PnL were losing. Bitquery found about 64% of wallets in those user vaults were down. The IC3 paper “Paper Agents, Paper Gains” measured Solana agent platforms where aggregate user PnL fell to about −$191.7 million across 925,323 holders, and many products labeled agents were not clearly autonomous. Telegram “AI bots” that demand seed phrases or withdrawal fees are scams. Real exchange bots keep funds in your exchange account.</p>
      <h2>DEX trading bots and AI agents</h2>
      <p>Perp DEXes rarely ship a Binance-sized bot supermarket. Automation is more often an API, an open-source bot, or an installable module. Orderly’s Starchild module is an in-DEX AI agent with a trader-set wallet policy. An agent with a sandbox is still not a profit guarantee. Leverage, liquidation, and funding stay the hard problems.</p>
      <h2>What to do on IDX Exchange</h2>
      <p>Learn maker and taker fees, funding, and liquidation before you trust a bot with size. Practice on IDX with demo USDC. If you already have rules, skip marketplace copy cards and use market data plus your own strategy through the IDX Exchange API, then create keys in Portfolio. You still own leverage, funding, and liquidation risk.</p>
      <h2>Crypto trading bots FAQ</h2>
      <h3>Do crypto trading bots make money in 2027?</h3>
      <p>Sometimes in the right market regime — for example a grid in a range. They are not a guaranteed income machine. Fees, funding, leverage, and trend breakouts can erase grid profits or liquidate futures bots. Treat leaderboard screenshots as marketing, not a personal forecast.</p>
      <h3>What is the difference between a strategy bot and an AI trading agent?</h3>
      <p>A strategy bot follows fixed rules you or a template set — grid spacing, DCA interval, martingale steps. An AI agent is sold as something that can interpret conditions and revise a plan. Many “AI bots” are still rule engines with a chatbot skin. Judge the decision process, not the label.</p>
      <h3>Is copy trading safer than running my own bot?</h3>
      <p>It is simpler, not safer. You still hold the leverage and pay fees. You also depend on the leader’s risk habits and on fill quality that may differ from theirs. Prefer long running-time records and disclosed drawdowns over one-week ROI spikes.</p>
      <h3>Why do AI trading agents get so much hype?</h3>
      <p>Because the promise is set-and-forget profit. Public experiments and retail studies keep showing the opposite for most users: overtrading, inconsistent decisions, and large collective losses. Scams also use “AI bot” language on Telegram to demand deposits and fake withdrawal fees.</p>
      <h3>Does IDX Exchange have Binance-style grid bots?</h3>
      <p>IDX Exchange is a wallet-funded perpetual futures venue. This guide explains the wider market so you can judge bots and agents honestly. Practice risk and order flow on IDX with demo USDC before using any automation elsewhere. You can also build your own rules with the IDX Exchange API.</p>
      <h3>How should I practice before using bots?</h3>
      <p>Learn maker vs taker fees, funding, liquidation, and position sizing on a real perp UI first. IDX Exchange offers a demo path with test USDC so you can build habits without mainnet capital.</p>
`.trim();

export function replaceIdxSeoContent(html: string, innerHtml: string): string {
  const pattern = /<div id="idx-seo-content">[\s\S]*?<\/div>/;
  if (!pattern.test(html)) return html;
  return html.replace(
    pattern,
    `<div id="idx-seo-content">\n${innerHtml}\n    </div>`,
  );
}

export function withGuideStaticHtml(html: string, routePath: string): string {
  if (routePath !== TRADING_BOTS_GUIDE_PATH) return html;
  return replaceIdxSeoContent(html, GUIDE_SEO_INNER_HTML);
}
