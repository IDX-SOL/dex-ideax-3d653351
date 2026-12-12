import type { ReactNode } from "react";
import { ReferralProvider } from "@orderly.network/affiliate";
import { AFFILIATE_PROGRAM_URL, DOCS_URL } from "@/config/exchange/urls";
import { getRuntimeConfig } from "@/utils/runtime-config";

/** Shared Orderly ReferralProvider for program page CTA + Rewards dashboard. */
export function AffiliateReferralProvider({
  children,
}: {
  children: ReactNode;
}) {
  const brokerName = getRuntimeConfig("VITE_ORDERLY_BROKER_NAME");
  const referralLinkUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://dex.idxsolana.io";

  return (
    <ReferralProvider
      becomeAnAffiliateUrl={AFFILIATE_PROGRAM_URL}
      learnAffiliateUrl={`${DOCS_URL}/idx-exchange/affiliate`}
      referralLinkUrl={referralLinkUrl}
      overwrite={{
        shortBrokerName: brokerName,
        brokerName: brokerName,
      }}
    >
      {children}
    </ReferralProvider>
  );
}
