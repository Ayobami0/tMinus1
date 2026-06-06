import { Colors } from "@common/colors";
import AssetCard from "@components/feature/markets/asset_card";
import { EssentialsAddCoinSvg } from "@components/icons";
import { AppCircularLoader } from "@components/shared/app-loader";
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import TabHeader from "@components/shared/tab-header";
import { useGetAssetsQuery } from "@store/api/market";
import { Pressable, StyleSheet, View } from "react-native";

export default function Markets() {
  const { data, isLoading } = useGetAssetsQuery({}, { pollingInterval: 2000 });

  return (
    <AppScreenView
      hasScroll
      hasSafeArea={false}
      header={<TabHeader />}
      padding={{ horizontal: 20, top: 20, bottom: 80 }}
    >
      {isLoading ? (
        <View>
          <AppCircularLoader />
        </View>
      ) : (
        <View style={styles.container}>
          <AppSeparatedView>
            {data?.data.map((e, i) => (
              <AssetCard key={i} asset={e} />
            ))}
          </AppSeparatedView>
          <Pressable style={styles.addButton} onPress={() => {}}>
            <EssentialsAddCoinSvg />
            <AppText color={Colors.outlined}>Add Favorite</AppText>
          </Pressable>
        </View>
      )}
    </AppScreenView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addButton: {
    marginTop: 20,
    alignSelf: "stretch",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#3E474F80",
  },
});
