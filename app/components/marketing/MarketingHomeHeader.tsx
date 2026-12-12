import { useLocation } from "react-router-dom";
import {
  AccountMenuWidget,
  ChainMenuWidget,
} from "@orderly.network/ui-scaffold";
import { IdxHeaderBar } from "@/components/IdxHeaderBar";
import { useOrderlyBoot } from "@/contexts/OrderlyBootContext";
import { useIdxHeaderNavItems } from "@/hooks/useIdxHeaderNavItems";

/** Marketing shell header — Trade CTA on `/`; Connect + chain off-home when Orderly is booted. */
export function MarketingHomeHeader() {
  const location = useLocation();
  const { isBooted } = useOrderlyBoot();
  const { navItems, customMenus } = useIdxHeaderNavItems();
  const isHome = location.pathname === "/";
  const showWallet = isBooted && !isHome;

  return (
    <IdxHeaderBar
      components={
        showWallet
          ? {
              walletConnect: <AccountMenuWidget />,
              chainMenu: <ChainMenuWidget />,
            }
          : {}
      }
      navItems={navItems}
      customMenus={customMenus}
    />
  );
}
