import { Colors } from "@common/colors";
import { OnboardingSignUpCompletedSvg } from "@components/icons";
import { AppButton } from "@components/shared/app-button";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import { router } from "expo-router";
import { Image, View } from "react-native";

export default function AccountCreatedScreen() {
  return (
    <AppScreenView hasSafeArea={false} padding={{ horizontal: 20, top: 90 }}>
      <Image
        source={require("@assets/images/onboarding-bg.png")}
        style={{ position: "absolute" }}
      />
      <View style={{ flex: 1, alignItems: "center", gap: 40 }}>
        <OnboardingSignUpCompletedSvg />
        <AppText
          variant="bold"
          size={32}
          color={Colors.onSecondary}
          style={{ textAlign: "center" }}
        >
          Your account has been successfully created!
        </AppText>
        <AppButton
          variant="default"
          onPress={() => {
            router.replace("/home");
          }}
        >
          Get Started
        </AppButton>
      </View>
    </AppScreenView>
  );
}
