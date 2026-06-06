import { AppHeader } from "@components/shared/app-header";
import { Stack } from "expo-router";

export default function KYCLayout() {
  return (
    <Stack screenOptions={{ header: () => <AppHeader onlyShowBackButton /> }} />
  );
}
