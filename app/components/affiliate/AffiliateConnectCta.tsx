import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReferralContext } from "@orderly.network/affiliate";
import { useAppContext } from "@orderly.network/react-app";
import { modal } from "@orderly.network/ui";
import { AffiliateReferralProvider } from "@/components/affiliate/AffiliateReferralProvider";
import { AFFILIATE_URL, FUTURES_URL } from "@/config/exchange/urls";
import { useOrderlyBoot } from "@/contexts/OrderlyBootContext";
import { useAffiliateDashboardAccess } from "@/hooks/useAffiliateDashboardAccess";
import { triggerHeaderConnect } from "@/utils/triggerHeaderConnect";

/** Orderly registers these when @orderly.network/affiliate loads. */
const REFERRAL_CODE_FORM_DIALOG_ID = "ReferralCodeFormDialogId";
const BIND_REFERRAL_CODE_DIALOG_ID = "BindReferralCodeDialogId";

function parseMaxRebateRateInfoFromSettled(
  result: PromiseSettledResult<unknown>,
) {
  if (result.status !== "fulfilled") return undefined;
  if (typeof result.value !== "object" || result.value === null) {
    return undefined;
  }
  return result.value as {
    max_rebate_rate?: number;
    bonus_max_rebate_rate?: number;
    base_rebate_rate?: number;
  };
}

/**
 * Connect / open dashboard for the affiliate hub.
 * Keeps create-account + enable-trading modals on /affiliate-program;
 * only navigates to Rewards when Orderly would show the real dashboard.
 */
export function AffiliateConnectCta() {
  const { isBooted } = useOrderlyBoot();
  if (!isBooted) {
    return (
      <button type="button" className="ex-btn ex-btn-primary" disabled>
        Connect wallet
      </button>
    );
  }
  return (
    <AffiliateReferralProvider>
      <AffiliateConnectCtaReady />
    </AffiliateReferralProvider>
  );
}

function AffiliateConnectCtaReady() {
  const navigate = useNavigate();
  const { connectWallet } = useAppContext();
  const {
    disconnected,
    tradingReady,
    dashboardReady,
    hasAffiliateAccess,
    isMultiLevelReferralUnlocked,
    isLoading,
  } = useAffiliateDashboardAccess();
  const {
    isTrader,
    maxRebateRate,
    maxRebateRateInfo,
    bonusMaxRebateRate,
    baseRebateRate,
    generateCode,
    multiLevelRebateInfoMutate,
    maxRebateRateMutate,
    mutate,
  } = useReferralContext();
  const [pendingFlow, setPendingFlow] = useState(false);
  const pendingRef = useRef(false);

  const showCreateReferralCodeModal = useCallback(
    (maxRateInfoOverride?: {
      max_rebate_rate?: number;
      bonus_max_rebate_rate?: number;
      base_rebate_rate?: number;
    }) => {
      const latestMaxRateInfo = maxRateInfoOverride ?? maxRebateRateInfo;
      modal.show(REFERRAL_CODE_FORM_DIALOG_ID, {
        type: "create",
        maxRebateRate: latestMaxRateInfo?.max_rebate_rate ?? maxRebateRate ?? 0,
        bonusMaxRebateRate:
          latestMaxRateInfo?.bonus_max_rebate_rate ?? bonusMaxRebateRate,
        baseRebateRate: latestMaxRateInfo?.base_rebate_rate ?? baseRebateRate,
        referralCode: generateCode?.code,
        directBonusRebateRate: 0,
        onSuccess: () => {
          void multiLevelRebateInfoMutate?.();
          navigate(AFFILIATE_URL);
        },
      });
    },
    [
      baseRebateRate,
      bonusMaxRebateRate,
      generateCode?.code,
      maxRebateRate,
      maxRebateRateInfo,
      multiLevelRebateInfoMutate,
      navigate,
    ],
  );

  const openCreateReferralCodeFlow = useCallback(() => {
    if (!isTrader) {
      modal.show(BIND_REFERRAL_CODE_DIALOG_ID, {
        onSuccess: async ({ skipped }: { skipped?: boolean }) => {
          if (skipped) {
            showCreateReferralCodeModal();
            return;
          }
          const results = await Promise.allSettled([
            maxRebateRateMutate?.(),
            multiLevelRebateInfoMutate?.(),
            mutate?.(),
          ]);
          const latestMaxRebateRateInfo = parseMaxRebateRateInfoFromSettled(
            results[0],
          );
          showCreateReferralCodeModal(latestMaxRebateRateInfo);
        },
      });
      return;
    }
    showCreateReferralCodeModal();
  }, [
    isTrader,
    maxRebateRateMutate,
    multiLevelRebateInfoMutate,
    mutate,
    showCreateReferralCodeModal,
  ]);

  // After connect / enable-trading: dashboard or create-code. Never Apply.
  useEffect(() => {
    if (!pendingRef.current) return;
    if (!tradingReady) return;
    if (isLoading) return;

    pendingRef.current = false;
    setPendingFlow(false);

    if (dashboardReady) {
      navigate(AFFILIATE_URL);
      return;
    }

    if (isMultiLevelReferralUnlocked && !hasAffiliateAccess) {
      openCreateReferralCodeFlow();
    }
  }, [
    dashboardReady,
    hasAffiliateAccess,
    isLoading,
    isMultiLevelReferralUnlocked,
    navigate,
    openCreateReferralCodeFlow,
    tradingReady,
  ]);

  const onClick = useCallback(() => {
    if (dashboardReady) {
      navigate(AFFILIATE_URL);
      return;
    }

    if (tradingReady && !isLoading) {
      if (!isMultiLevelReferralUnlocked) {
        navigate(FUTURES_URL);
        return;
      }
      if (!hasAffiliateAccess) {
        openCreateReferralCodeFlow();
        return;
      }
      navigate(AFFILIATE_URL);
      return;
    }

    if (isLoading) return;

    pendingRef.current = true;
    setPendingFlow(true);
    triggerHeaderConnect(connectWallet);
  }, [
    connectWallet,
    dashboardReady,
    hasAffiliateAccess,
    isLoading,
    isMultiLevelReferralUnlocked,
    navigate,
    openCreateReferralCodeFlow,
    tradingReady,
  ]);

  let label = "Connect wallet";
  if (dashboardReady) label = "Open dashboard";
  else if (tradingReady && !isLoading && !isMultiLevelReferralUnlocked)
    label = "Trade to unlock";
  else if (tradingReady && !isLoading && !hasAffiliateAccess)
    label = "Create referral code";
  else if (isLoading || pendingFlow || (!disconnected && !tradingReady))
    label = "Continue setup";

  return (
    <button
      type="button"
      className="ex-btn ex-btn-primary"
      onClick={onClick}
      disabled={isLoading || (pendingFlow && disconnected)}
    >
      {label}
    </button>
  );
}
