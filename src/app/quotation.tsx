import { Colors } from "@common/colors";
import { formatErrorMessage } from "@common/helpers";
import { AppButton } from "@components/shared/app-button";
import { AppHeader } from "@components/shared/app-header";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import { AppDivider } from "@components/shared/app-divider";
import { useExecuteTradeMutation } from "@store/api/trade";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import Toast from "react-native-toast-message";
import { AppTextInput } from "@components/shared/app-text-input";
import { useForm } from "react-hook-form";

export default function Quotation() {
  const { quoteId, fromAsset, toAsset, fromAmount, toAmount, rate, expiresAt, type } = useLocalSearchParams();
  const [executeTrade, { isLoading: isExecuting }] = useExecuteTradeMutation();
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(0);

  const { control, handleSubmit } = useForm({
    defaultValues: {
      pin: "",
    },
  });

  useEffect(() => {
    if (expiresAt) {
      const expiry = new Date(expiresAt as string).getTime();
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const diff = Math.max(0, Math.floor((expiry - now) / 1000));
        setTimeLeft(diff);
        if (diff === 0) {
          clearInterval(interval);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [expiresAt]);

  const handleConfirm = async (data: { pin: string }) => {
    if (!data.pin) {
      Toast.show({ type: "error", text1: "Error", text2: "Please enter your PIN" });
      return;
    }

    try {
      await executeTrade({
        quoteId: quoteId as string,
        pin: data.pin,
      }).unwrap();
      
      Toast.show({
        type: "success",
        text1: "Trade Successful",
        text2: `You have successfully ${type === 'buy' ? 'bought' : type === 'sell' ? 'sold' : 'swapped'} assets.`,
      });
      
      router.dismissTo("/(tab)/wallet");
    } catch (e) {
      const error = formatErrorMessage(e);
      Toast.show({ type: "error", text1: error.error, text2: error.message });
    }
  };

  return (
    <AppScreenView
      header={<AppHeader title="Confirm Trade" />}
      hasSafeArea={false}
      padding={{ horizontal: 20 }}
    >
      <View style={styles.container}>
        <View style={styles.quoteCard}>
          <View style={styles.row}>
            <AppText color={Colors.disabled}>You Pay</AppText>
            <AppText variant="medium">{fromAmount} {fromAsset}</AppText>
          </View>
          <AppDivider style={{ marginVertical: 16 }} />
          <View style={styles.row}>
            <AppText color={Colors.disabled}>You Receive</AppText>
            <AppText variant="medium" color={Colors.success}>{toAmount} {toAsset}</AppText>
          </View>
          <AppDivider style={{ marginVertical: 16 }} />
          <View style={styles.row}>
            <AppText color={Colors.disabled}>Rate</AppText>
            <AppText variant="medium">1 {fromAsset} = {rate} {toAsset}</AppText>
          </View>
        </View>

        <View style={styles.timerContainer}>
          <AppText color={timeLeft < 10 ? Colors.error : Colors.onBackground}>
            Quote expires in: {timeLeft}s
          </AppText>
        </View>

        <View style={{ gap: 16, marginTop: 32 }}>
          <AppTextInput
            name="pin"
            control={control as any}
            label="Transaction PIN"
            placeholder="Enter 4-digit PIN"
            keyboardType="number-pad"
            maxLength={4}
            type="password"
          />
        </View>

        <View style={{ marginTop: "auto", paddingBottom: 20 }}>
          <AppButton
            loading={isExecuting}
            disabled={timeLeft === 0 || isExecuting}
            onPress={handleSubmit(handleConfirm)}
          >
            Confirm {type === 'buy' ? 'Buy' : type === 'sell' ? 'Sell' : 'Swap'}
          </AppButton>
          {timeLeft === 0 && (
            <AppText color={Colors.error} style={{ textAlign: 'center', marginTop: 8 }}>
              Quote has expired. Please go back and generate a new one.
            </AppText>
          )}
        </View>
      </View>
    </AppScreenView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  quoteCard: {
    backgroundColor: Colors.background,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.hairlineBorder,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timerContainer: {
    alignItems: "center",
    marginTop: 24,
  },
});
