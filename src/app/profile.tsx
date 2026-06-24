import { Colors } from "@common/colors";
import ProfileView from "@components/feature/home/profile-view";
import { SectionTile } from "@components/feature/settings/section-tile";
import { EssentialsArrowSvg } from "@components/icons";
import { AppText } from "@components/shared/app-text";
import { useGetPriceAlertsQuery } from "@store/api/user";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { logout } from "@store/session/sessionSlice";
import { router } from "expo-router";
import { View } from "react-native";

export default function Profile() {
  const user = useAppSelector((state) => state.session.user);
  const { data: priceAlertsData } = useGetPriceAlertsQuery();
  const dispatch = useAppDispatch();

  const watchlist = user?.watchlist ?? [];

  const logOut = () => {
    router.dismissTo("/(auth)");
    dispatch(logout());
  };

  return (
    <ProfileView title="Profile" user={user}>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingTop: 20 }}>
          <SectionTile
            title="Security"
            subtitle="2FA, PIN, recovery codes"
            onPress={() => router.push("/settings/security")}
            surfix={<EssentialsArrowSvg />}
          />
          <SectionTile
            title="Price Alerts"
            subtitle={`${priceAlertsData?.data.filter((alert) => alert.isActive).length ?? 0} active alerts`}
            onPress={() => router.push("/settings/price-alerts")}
            surfix={<EssentialsArrowSvg />}
          />
          <SectionTile
            title="Watchlist"
            subtitle={
              watchlist.length === 0
                ? "No watchlist items"
                : watchlist.join(",  ")
            }
            onPress={() => {}}
            surfix={<EssentialsArrowSvg />}
          />
        </View>
        <AppText
          color={Colors.error}
          size={18}
          onPress={logOut}
          style={{ alignSelf: "center" }}
        >
          Logout
        </AppText>
      </View>
    </ProfileView>
  );
}
