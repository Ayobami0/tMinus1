import { AppHeader } from "@components/shared/app-header";
import { router, Stack, usePathname } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { Colors } from "@common/colors";

export default function KYCLayout() {
  const pathname = usePathname();
  const showAction = !pathname.includes("limit");

  return (
    <Stack
      screenOptions={{
        header: () => (
          <AppHeader
            onlyShowBackButton
            actions={
              !showAction ? undefined : (
                <TouchableOpacity
                  onPress={() => router.push("/(auth)/(kyc)/limits")}
                  style={{ marginRight: 8 }}
                >
                  <AntDesign
                    name="info-circle"
                    size={20}
                    color={Colors.primary}
                  />
                </TouchableOpacity>
              )
            }
          />
        ),
      }}
    />
  );
}
