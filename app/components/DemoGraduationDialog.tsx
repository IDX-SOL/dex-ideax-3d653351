import { useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  modal,
  useModal,
  Button,
  Box,
  Text,
} from "@orderly.network/ui";
import { DOCS_EXCHANGE_DEMO_URL } from "@/config/exchange/urls";
import { markDemoGraduationDialogAsShown } from "@/utils/demoGraduation";

interface DemoGraduationDialogProps {
  onClose?: () => void;
}

const DemoGraduationDialog = modal.create<DemoGraduationDialogProps>(
  (props) => {
    const { visible, hide, onOpenChange } = useModal();

    const handleClose = useCallback(() => {
      markDemoGraduationDialogAsShown();
      hide();
      props.onClose?.();
    }, [hide, props]);

    return (
      <Dialog open={visible} onOpenChange={onOpenChange}>
        <DialogContent className="oui-bg-base-8 oui-border oui-border-line-12">
          <DialogHeader>
            <DialogTitle>Account Graduation Notice</DialogTitle>
          </DialogHeader>

          <div className="oui-py-4">
            <Box className="oui-flex oui-flex-col oui-gap-6">
              <Box className="oui-flex oui-flex-col oui-gap-4">
                <Text className="oui-text-sm oui-text-base-contrast-80 oui-leading-relaxed">
                  This DEX migrated to a new broker ID, which means all users
                  now have new accounts. Practice trading on IDX Exchange with a
                  demo account and free test USDC before you trade on mainnet.
                </Text>

                <Text className="oui-text-sm oui-text-base-contrast-80 oui-leading-relaxed">
                  See the demo account guide for how to switch to Devnet, claim
                  test USDC, and try the order ticket risk-free.
                </Text>
              </Box>

              <Box className="oui-flex oui-flex-col oui-gap-3">
                <a
                  href={DOCS_EXCHANGE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oui-w-full"
                  onClick={handleClose}
                >
                  <Button className="oui-w-full" size="lg">
                    Read the demo guide
                  </Button>
                </a>
              </Box>

              <Box className="oui-text-xs oui-text-base-contrast-54 oui-text-center">
                Demo guide:{" "}
                <a
                  href={DOCS_EXCHANGE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oui-text-primary-100 hover:oui-text-primary-80 oui-underline"
                >
                  docs.idxsolana.io/idx-exchange/demo-account
                </a>
              </Box>
            </Box>
          </div>
        </DialogContent>
      </Dialog>
    );
  },
);

export const showDemoGraduationDialog = (onClose?: () => void) => {
  modal.show(DemoGraduationDialog, { onClose });
};

export default DemoGraduationDialog;
