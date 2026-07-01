import { Colors } from "@common/colors";
import ProfileView from "@components/feature/home/profile-view";
import { SectionTile } from "@components/feature/settings/section-tile";
import { EssentialsArrowSvg } from "@components/icons";
import { AppText } from "@components/shared/app-text";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { logout } from "@store/session/sessionSlice";
import { router } from "expo-router";
import { View } from "react-native";

export default function Profile() {
  const user = useAppSelector((state) => state.session.user);
  const dispatch = useAppDispatch();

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
            title="Market Preferences"
            subtitle="Watchlist & Price alerts"
            onPress={() => router.push("/settings/market-preferences")}
            surfix={<EssentialsArrowSvg />}
          />
          <SectionTile
            title="General Preferences"
            subtitle="Currency, language, and theme"
            onPress={() => router.push("/settings/preferences")}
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
