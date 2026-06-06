import KYCVerificationView, {
  KycStage,
} from "@components/feature/auth/kyc-verification-view";
import { AppScreenView } from "@components/shared/app-view";
import { useLocalSearchParams } from "expo-router";

export default function KYCVerificationScreen() {
  const { status } = useLocalSearchParams<{ status?: string }>();
  let initialStage: KycStage | undefined = undefined;

  // if (status === "pending") {
  //   initialStage = "resultPending";
  // }

  return (
    <AppScreenView hasSafeArea={false}>
      <KYCVerificationView initialStage={initialStage} />
    </AppScreenView>
  );
}
