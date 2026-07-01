import { Colors } from "@common/colors";
import { DeviceData } from "@common/types";
import { toTitleCase } from "@common/utils";
import { SectionHeader } from "@components/feature/settings/section-header"
import { AppHeader } from "@components/shared/app-header"
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AssetCardSkeleton } from "@components/shared/app-shimmer";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view"
import { Ionicons } from "@expo/vector-icons";
import { useGetDeviceQuery } from "@store/api/user";
import { StyleSheet, View } from "react-native";

export default function Devices() {
  const { data, isLoading } = useGetDeviceQuery();

  const devices = data?.data ?? [];

  return <AppScreenView header={<AppHeader onlyShowBackButton />} hasSafeArea={false} padding={{ top: 12, horizontal: 20 }}>
    <SectionHeader title="Devices" subtitle="Registered devices for push notification and session awareness." />
    {isLoading ?
      <AppSeparatedView
        style={{ marginTop: 20 }}
        separator={<View style={{ height: 12 }} />}
      >
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
      </AppSeparatedView>
      :
      <AppSeparatedView
        style={{ marginTop: 20 }}
        separator={<View style={{ height: 12 }} />}
        emptyComponent={EmptyList}
      >
        {devices.map((e) => <DeviceCard data={e} />)}
      </AppSeparatedView>

    }
  </AppScreenView >
}

function EmptyList() {
  return <View>
    <AppText color={Colors.onSecondary} variant="bold">No registered devices</AppText>
    <AppText>New device alerts appear here after sign in from another device.</AppText>
  </View>
}

function mapDeviceToIcon(device: string) {
  switch (device) {
    case "ios":
      return "phone-portrait-outline";
    case "android":
      return "phone-portrait-sharp"
  }
}

function DeviceCard({ data }: { data: DeviceData, isCurrent?: boolean }) {

  return <View style={styles.deviceCard}>
    <View>
      <Ionicons name={mapDeviceToIcon(data.platform)} color={Colors.onBackground} size={24} />
    </View>
    <View style={{ flex: 1 }}>
      <AppText color={Colors.onSecondary} variant="bold">{toTitleCase(data.platform)}</AppText>
      <AppText variant="regular">{`Last seen: ${(new Date(data.lastSeenAt)).toLocaleString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })

        }`}</AppText>
    </View>
    <AppText color={Colors.primary} variant="bold">Active</AppText>
  </View>
}

const styles = StyleSheet.create({
  deviceCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    gap: 8
  },
  emptyList: {
    backgroundColor: Colors.background,
    borderRadius: 20,
    padding: 16
  }
});
