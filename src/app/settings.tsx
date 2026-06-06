import { AppHeader } from "@components/shared/app-header";
import { AppScreenView } from "@components/shared/app-view";

export default function Settings() {
  return (
    <AppScreenView
      header={<AppHeader title="Settings" showTitle onlyShowBackButton />}
    ></AppScreenView>
  );
}
