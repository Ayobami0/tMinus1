import { Colors } from "@common/colors";
import ProfileView from "@components/feature/home/profile-view";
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
      <View
        style={{ flex: 1, alignItems: "center", justifyContent: "flex-end" }}
      >
        <AppText color={Colors.error} size={18} onPress={logOut}>
          Logout
        </AppText>
      </View>
    </ProfileView>
  );
}
