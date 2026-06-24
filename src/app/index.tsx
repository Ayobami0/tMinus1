import { Redirect } from "expo-router";
import { useAppSelector } from "@store/hooks";

export default function Index() {
  const { isOnboardingComplete, isLoading, token } = useAppSelector(
    (state) => state.session,
  );


  if (isLoading) {
    return null;
  }

  if (!isOnboardingComplete) {
    return <Redirect href={"/onboarding" as any} />;
  }

  if (token) {
    return <Redirect href="/home" />;
  }

  return <Redirect href="/(auth)" />;
}
