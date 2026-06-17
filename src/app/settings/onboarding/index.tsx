import { OnboardingView } from "@components/feature/onboarding/onboarding-view";
import { AppScreenView } from "@components/shared/app-view";
import { useEvent } from "react-native-reanimated";

export default function Index() {
  useEvent(() => { }, []);

  return (
    <AppScreenView hasSafeArea={false}>
      <OnboardingView />
    </AppScreenView>
  );
}
