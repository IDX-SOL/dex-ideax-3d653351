import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@orderly.network/react-app";
import { Flex, Spinner } from "@orderly.network/ui";
import { AFFILIATE_PROGRAM_URL } from "@/config/exchange/urls";
import { useAffiliateDashboardAccess } from "@/hooks/useAffiliateDashboardAccess";

/**
 * Redirects Orderly LandingPage-equivalent users to /affiliate-program
 * so /rewards/affiliate only shows the real dashboard.
 */
export function AffiliateDashboardGate({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { initialized } = useAppContext();
  const { tradingReady, showLandingEquivalent, isLoading, validating } =
    useAffiliateDashboardAccess();
  const [delay, setDelay] = useState(!initialized);

  useEffect(() => {
    const timer = setTimeout(() => setDelay(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (validating || delay) return;
    if (tradingReady && isLoading) return;
    if (!showLandingEquivalent) return;

    navigate(AFFILIATE_PROGRAM_URL, { replace: true });
  }, [
    delay,
    isLoading,
    navigate,
    showLandingEquivalent,
    tradingReady,
    validating,
  ]);

  if (validating || delay || (tradingReady && isLoading)) {
    return (
      <Flex justify="center" itemAlign="center" height="100vh">
        <Spinner />
      </Flex>
    );
  }

  if (showLandingEquivalent) {
    return null;
  }

  return children;
}
