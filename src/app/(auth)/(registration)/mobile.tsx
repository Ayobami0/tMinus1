import { AppText } from "@components/shared/app-text";
import { AppTextInput } from "@components/shared/app-text-input";
import { AppScreenView } from "@components/shared/app-view";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpPhoneSchema } from "@common/types";
import { AppButton } from "@components/shared/app-button";
import { Colors } from "@common/colors";
import { setMobile } from "@store/registration/registrationSlice";
import { useAppDispatch } from "@store/hooks";

export default function MobileScreen() {
  const dispatch = useAppDispatch();
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(SignUpPhoneSchema),
    defaultValues: {
      mobile: "",
    },
  });
  const onSubmit = (data: { mobile: string }) => {
    dispatch(setMobile(data.mobile));
    router.push("/(auth)/(registration)/otp");
  };
  return (
    <AppScreenView hasSafeArea padding={{ horizontal: 20 }}>
      <AppText
        variant="bold"
        size={32}
        style={{ marginBottom: 20 }}
        color={Colors.onSecondary}
      >
        Enter mobile number
      </AppText>
      <AppText
        variant="regular"
        size={14}
        style={{ marginBottom: 57, marginRight: 10 }}
      >
        {/* @eslint-disable-next-line */}
        Please type your number, then we&#x27;ll send a verification code for
        authentication.
      </AppText>
      <AppTextInput
        // @ts-ignore
        control={control}
        name="mobile"
        placeholder="Enter your mobile"
        label="Mobile Number"
      />
      <AppButton onPress={handleSubmit(onSubmit)} style={{ marginTop: 60 }}>
        Send OTP
      </AppButton>
    </AppScreenView>
  );
}
