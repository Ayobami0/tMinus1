import { Colors } from "@common/colors";
import { AppButton } from "@components/shared/app-button";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useAppSelector } from "@store/hooks";

export default function KYCInfoScreen() {
  const user = useAppSelector((state) => state.session.user);
  return (
    <AppScreenView hasSafeArea={false} padding={{ horizontal: 20 }}>
      <View style={{ gap: 8 }}>
        <AppText size={20} variant="bold" color={Colors.onSecondary}>
          Verify to unlock limits
        </AppText>
        <AppText>
          Complete identity verification from inside the app before high-value
          trading or withdrawals.
        </AppText>
      </View>
      <View style={{ flex: 1, marginTop: 40, gap: 16, marginBottom: 80 }}>
        <View style={styles.levelCard}>
          <View style={styles.levelBubble}>
            <AppText size={12} color={Colors.onSecondary} variant="bold">
              Level 0
            </AppText>
          </View>
          <AppText size={24} color={Colors.onSecondary} variant="bold">
            Starter Account
          </AppText>
          <AppText style={{ textAlign: "center" }}>
            Browse markets only for now. Verify to trade, withdraw, and raise
            sandbox deposit limits.
          </AppText>
        </View>
        <AdvantageCard title="Trade limits" isLocked />
        <AdvantageCard title="Withdrawal limits" isLocked />
        <AdvantageCard title="Sandbox deposit" advantage="$100 Max" isLocked />
      </View>
      <View style={{ flex: 0 }}>
        <AppButton onPress={() => router.push(`/(auth)/(kyc)/verification?status=${user?.kycStatus}`)}>
          Start Verification
        </AppButton>
        <AppText
          color={Colors.outlined}
          size={12}
          style={{ textAlign: "center", marginTop: 4 }}
        >
          You can continue browsing markets without verification.
        </AppText>
      </View>
    </AppScreenView>
  );
}

function AdvantageCard({
  title,
  advantage,
  isLocked,
}: {
  title: string;
  advantage?: string;
  isLocked: boolean;
}) {
  const right =
    advantage != null ? (
      <AppText variant="bold" color={Colors.onSecondary}>
        {advantage}
      </AppText>
    ) : (
      <AppText color={isLocked ? Colors.error : Colors.success} variant="bold">
        {isLocked ? "Locked" : "Unlocked"}
      </AppText>
    );
  return (
    <View style={styles.advantageCard}>
      <AppText>{title}</AppText>
      <AppText>{right}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  advantageCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Colors.background,
  },
  levelCard: {
    paddingTop: 80,
    backgroundColor: Colors.background,
    alignItems: "center",
    borderRadius: 20,
    gap: 12,
    padding: 24,
  },
  levelBubble: {
    backgroundColor: Colors.withOp(Colors.success, 0.6),
    position: "absolute",
    top: 20,
    width: 80,
    height: 80,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
});
