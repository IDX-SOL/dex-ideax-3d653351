/** Format checks for inquiry forms. Wallet checks are not full checksums. */

const HTTP_URL = /^https?:\/\/[^\s]+$/i;
const VOLUME_DIGITS = /^\d+$/;

/** VIP requests are for $5M+ monthly volume. */
export const INQUIRY_WHALE_VOLUME_MIN = 5_000_000;
/** Affiliate apply: expect meaningful referred volume. */
export const INQUIRY_AFFILIATE_VOLUME_MIN = 1_000_000;

export const INQUIRY_AUDIENCE_INVALID =
  "Enter a full social link starting with https:// (X, Telegram, YouTube, etc.).";

export const INQUIRY_VOLUME_INVALID =
  "Enter a whole USD amount using numbers only (no commas or symbols).";

const EMAIL =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

export const INQUIRY_CONTACT_INVALID = "Enter a valid email address.";

export function isValidInquiryContact(raw: string): boolean {
  return EMAIL.test(raw.trim());
}

export function isValidInquiryAudienceUrl(raw: string): boolean {
  return HTTP_URL.test(raw.trim());
}

/** Digits only; returns the integer or null if invalid. */
export function parseInquiryVolume(raw: string): number | null {
  const value = raw.trim();
  if (!VOLUME_DIGITS.test(value)) return null;
  const amount = Number(value);
  if (!Number.isSafeInteger(amount)) return null;
  return amount;
}

export function isValidInquiryVolume(
  raw: string,
  min: number,
): { ok: true; amount: number } | { ok: false; message: string } {
  const amount = parseInquiryVolume(raw);
  if (amount === null) {
    return { ok: false, message: INQUIRY_VOLUME_INVALID };
  }
  if (amount < min) {
    return {
      ok: false,
      message: `Enter at least $${min.toLocaleString("en-US")} (numbers only).`,
    };
  }
  return { ok: true, amount };
}

const EVM = /^0x[a-fA-F0-9]{40}$/;
const SOLANA = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const BTC_LEGACY = /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/;
const BTC_BECH32 = /^(bc1|tb1)[a-z0-9]{25,74}$/i;
const TRON = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

export const INQUIRY_WALLET_HINT =
  "EVM (0x…), Solana, Bitcoin, or Tron public address. Never share a seed or private key.";

export const INQUIRY_WALLET_PLACEHOLDER = "0x…, Solana, bc1…/1…, or T…";

export const INQUIRY_WALLET_INVALID =
  "Enter a valid public wallet address (EVM, Solana, Bitcoin, or Tron).";

export function isValidInquiryWallet(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  return (
    EVM.test(value) ||
    SOLANA.test(value) ||
    BTC_LEGACY.test(value) ||
    BTC_BECH32.test(value) ||
    TRON.test(value)
  );
}
