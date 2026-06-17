import { formatErrorMessage } from "@common/helpers";
import { AppButton } from "@components/shared/app-button";
import { AppHeader } from "@components/shared/app-header";
import AppOtpInput from "@components/shared/app-otp-input";
import { AppScreenView } from "@components/shared/app-view";
import { useVerify2faMutation } from "@store/api/auth";
import { useAppDispatch } from "@store/hooks";
import { setCredentials } from "@store/session/sessionSlice";
import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { SectionHeader } from "@components/feature/settings/section-header";

export default function TwoFAVerify() {
  const { challengeId } = useLocalSearchParams<{ challengeId: string }>();
  const [verify, { isLoading }] = useVerify2faMutation();
  const dispatch = useAppDispatch();
  const [code, setCode] = useState("");

  const handleVerify = async () => {
    if (code.length < 6 || !challengeId) return;
    try {
      const response = await verify({ challengeId, code }).unwrap();

      // @ts-ignore
      const { token, user, refreshToken } = response.data;
      await dispatch(setCredentials({ user, token, refreshToken })).unwrap();
      router.replace("/home");
    } catch (e) {
      const error = formatErrorMessage(e);
      Toast.show({ type: "error", text1: error.error, text2: error.message });
    }
  };

  return (
    <AppScreenView
      header={<AppHeader onlyShowBackButton />}
      hasSafeArea={false}
      padding={{ horizontal: 20 }}
    >
      <View style={{ marginTop: 20 }}>
        <SectionHeader
          title="2FA Verification"
          subtitle="Enter the 6-digit code from your authenticator app to verify your identity."
        />
      </View>

      <View style={{ marginTop: 40 }}>
        <AppOtpInput
          numberOfDigits={6}
          label="Authenticator code"
          onFilled={setCode}
        />
      </View>

      <View style={{ marginTop: "auto", paddingBottom: 20 }}>
        <AppButton
          disabled={code.length < 6 || isLoading}
          loading={isLoading}
          onPress={handleVerify}
        >
          Verify
        </AppButton>
      </View>
    </AppScreenView>
  );
}
