import { OtpInput, OtpInputProps } from "react-native-otp-entry";
import { StyleSheet } from "react-native";
import { Colors } from "@common/colors";
import { Typography } from "@common/typography";

type AppOtpInputProps = OtpInputProps & {
  isError?: boolean;
};

export default function AppOtpInput({
  numberOfDigits,
  isError,
  ...props
}: AppOtpInputProps) {
  return (
    <OtpInput
      theme={{
        containerStyle: styles.container,
        pinCodeContainerStyle: {
          ...styles.pinCodeContainer,
          ...(isError ? styles.pinCodeContainerError : {}),
        },
        pinCodeTextStyle: styles.pinCodeText,
        focusStickStyle: {
          ...styles.focusStick,
          ...(isError ? styles.focusStickError : {}),
        },
      }}
      numberOfDigits={numberOfDigits ?? 6}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  focusStick: {
    backgroundColor: Colors.primary,
    height: 20,
  },
  focusStickError: {
    backgroundColor: Colors.error,
  },
  pinCodeText: {
    color: Colors.onSecondary,
    fontSize: 32,
    fontFamily: Typography.bold,
  },
  pinCodeContainer: {
    backgroundColor: Colors.background,
    height: 50,
    width: 50,
    borderRadius: 12,
    borderWidth: 0,
  },
  pinCodeContainerError: {
    borderWidth: 1,
    borderColor: Colors.error,
  },
});
