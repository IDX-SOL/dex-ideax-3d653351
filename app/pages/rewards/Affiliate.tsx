import { Dashboard } from "@orderly.network/affiliate";
import { AffiliateDashboardGate } from "@/components/affiliate/AffiliateDashboardGate";
import { AffiliateReferralProvider } from "@/components/affiliate/AffiliateReferralProvider";
import { usePageSEO } from "@/hooks/usePageSEO";
import { renderSEOTags } from "@/utils/seo-tags";

export default function RewardsAffiliate() {
  const { tags, pageTitle } = usePageSEO("Affiliate");

  return (
    <>
      {renderSEOTags(tags, pageTitle)}
      <AffiliateReferralProvider>
        <AffiliateDashboardGate>
          <Dashboard.DashboardPage
            classNames={{
              root: "oui-flex oui-justify-center",
              home: "oui-py-6 oui-px-4 lg:oui-px-6 lg:oui-py-12 xl:oui-pl-4 xl:oui-pr-6 oui-w-full",
              dashboard:
                "oui-py-6 oui-px-4 lg:oui-px-6 xl:oui-pl-3 xl:oui-pr-6",
            }}
          />
        </AffiliateDashboardGate>
      </AffiliateReferralProvider>
    </>
  );
}
