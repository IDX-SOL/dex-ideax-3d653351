import { useReferralContext } from "@orderly.network/affiliate";
import { useAccount } from "@orderly.network/hooks";
import { useAppContext } from "@orderly.network/react-app";
import { AccountStatusEnum } from "@orderly.network/types";

/**
 * Mirrors Orderly affiliate DashboardPage LandingPage gates so CTA + Rewards
 * redirect stay in sync.
 */
export function useAffiliateDashboardAccess() {
  const { state } = useAccount();
  const { wrongNetwork, disabledConnect } = useAppContext();
  const {
    isAffiliate = false,
    isLoading = false,
    isMultiLevelEnabled = false,
    isMultiLevelReferralUnlocked = false,
    multiLevelRebateInfo,
  } = useReferralContext();

  const disconnected =
    disabledConnect || state.status <= AccountStatusEnum.NotConnected;

  const tradingReady =
    !wrongNetwork &&
    !disabledConnect &&
    (state.status >= AccountStatusEnum.EnableTrading ||
      state.status === AccountStatusEnum.EnableTradingWithoutConnected);

  const hasAffiliateAccess =
    Boolean(multiLevelRebateInfo?.referral_code) || Boolean(isAffiliate);

  const showLandingEquivalent =
    !tradingReady || (isMultiLevelEnabled && !hasAffiliateAccess);

  const dashboardReady =
    tradingReady && !isLoading && (!isMultiLevelEnabled || hasAffiliateAccess);

  return {
    disconnected,
    tradingReady,
    dashboardReady,
    showLandingEquivalent,
    hasAffiliateAccess,
    isMultiLevelReferralUnlocked: Boolean(isMultiLevelReferralUnlocked),
    isLoading,
    validating: state.validating,
  };
}
