import { Colors } from "@common/colors";
import BalanceAssetCard from "@components/feature/wallet/balance-asset-card";
import { BulkIconHideSvg, BulkIconShowSvg } from "@components/icons";
import { AppButton } from "@components/shared/app-button";
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import { useGetWalletQuery } from "@store/api/wallet";
import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

export default function Wallet() {
  const { data, isLoading } = useGetWalletQuery();
  const [isVisible, setIsVisible] = useState(true);

  const walletData = data?.data;

  const assetBalance = !isLoading
    ? walletData?.wallet.balances
        .reduce((acc, e) => acc + e.available, 0)
        .toFixed(2)
    : "-";
  const usdBalance = !isLoading
    ? `$${walletData?.portfolioValueUsd.toFixed(2)}`
    : "-";

  const assetBal = isVisible ? assetBalance : "******";
  const dollarBal = isVisible ? `${usdBalance}` : "******";

  return (
    <AppScreenView hasSafeArea={false} hasScroll padding={{ horizontal: 20 }}>
      <View style={{ position: "relative" }}>
        <Image
          source={require("@assets/images/wallet-bg.png")}
          style={{ position: "absolute" }}
        />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 49,
          }}
        >
          <View style={{ gap: 4 }}>
            <AppText style={{ paddingBottom: 12 }} color={Colors.outlined}>
              Current Balance
            </AppText>
            <AppText size={32} color={Colors.onSecondary}>
              {assetBal}
            </AppText>
            <AppText color={Colors.outlined}>{dollarBal}</AppText>
          </View>
          <Pressable
            onPress={() => setIsVisible(!isVisible)}
            style={styles.balanceVisibilityToggleContainer}
          >
            {isVisible ? <BulkIconShowSvg /> : <BulkIconHideSvg />}
          </Pressable>
        </View>
        <View style={{ flexDirection: "row", gap: 8, paddingTop: 56 }}>
          <AppButton>Deposit</AppButton>
          <AppButton variant="secondary">Withdraw</AppButton>
          <AppButton variant="secondary">Transfer</AppButton>
        </View>
        <AppSeparatedView style={{ marginTop: 30 }}>
          {walletData?.wallet.balances.map((e, i) => (
            <BalanceAssetCard key={i} asset={e} />
          ))}
        </AppSeparatedView>
      </View>
    </AppScreenView>
  );
}

const styles = StyleSheet.create({
  balanceVisibilityToggleContainer: {
    borderRadius: 100,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    width: 44,
  },
});
