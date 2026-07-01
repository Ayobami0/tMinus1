import { Colors } from "@common/colors";
import { Balance } from "@common/types";
import { getAssetIconUrl, getCryptoName, getCurrencySymbol } from "@common/utils";
import { AppText } from "@components/shared/app-text";
import { useGetAssetDetailQuery } from "@store/api/market";
import { useAppSelector } from "@store/hooks";
import { Image, View } from "react-native";
import { SvgUri } from "react-native-svg";

type BalanceAssetCardProps = {
  asset: Balance;
};

export default function BalanceAssetCard({ asset }: BalanceAssetCardProps) {
  const { data: assetData, isLoading } = useGetAssetDetailQuery(
    asset.assetSymbol,
  );
  const user = useAppSelector((state) => state.session.user);

  const available = asset.available;
  const symbol = asset.assetSymbol;
  const currencySymbol = getCurrencySymbol(user?.settings?.fiatCurrency);

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row", gap: 13 }}>
        <SvgUri
          fallback={<Image source={require("@assets/images/us-dollar.png")} />}
          uri={getAssetIconUrl(symbol)}
          width={40}
          height={40}
        />
        <View style={{}}>
          <AppText variant="bold" color={Colors.onSecondary}>
            {getCryptoName(symbol)}
          </AppText>
          <AppText color={Colors.outlined}>{symbol}</AppText>
        </View>
      </View>
      <View style={{ alignItems: "flex-end", gap: 4 }}>
        <AppText
          color={Colors.onSecondary}
          variant="bold"
        >{`${available.toFixed(6)}`}</AppText>
        <AppText color={Colors.outlined}>
          {isLoading
            ? "-"
            : `${currencySymbol}${((assetData?.priceUsd ?? 0) * available).toFixed(2)}`}
        </AppText>
      </View>
    </View>
  );
}
