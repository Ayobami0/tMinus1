import { Colors } from "@common/colors";
import { Balance } from "@common/types";
import { getAssetIconUrl, getCryptoName } from "@common/utils";
import { AppText } from "@components/shared/app-text";
import { Image, View } from "react-native";
import { SvgUri } from "react-native-svg";

type BalanceAssetCardProps = {
  asset: Balance;
};

export default function BalanceAssetCard({ asset }: BalanceAssetCardProps) {
  const available = asset.available;
  const symbol = asset.assetSymbol;
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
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
        >{`${available.toFixed(2)}`}</AppText>
        <AppText color={Colors.outlined}>{`$${available.toFixed(2)}`}</AppText>
      </View>
    </View>
  );
}
