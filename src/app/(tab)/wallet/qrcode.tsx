import WalletView from "@components/feature/home/wallet-view";
import QRCodeView from "@components/feature/home/scanqr-view";
import { AppScreenView } from "@components/shared/app-view";
import TabHeader from "@components/shared/tab-header";
import { useState } from "react";
import { useLocalSearchParams } from "expo-router";

export default function QRCode() {
  const { view: defaultView } = useLocalSearchParams();

  const [view, setView] = useState<"wallet" | "qrcode">(
    (defaultView as "wallet" | "qrcode") ?? "wallet",
  );

  return (
    <AppScreenView hasSafeArea={false} hasScroll header={<TabHeader />}>
      {view === "wallet" && <WalletView setView={setView} />}
      {view === "qrcode" && <QRCodeView setView={setView} />}
    </AppScreenView>
  );
}
