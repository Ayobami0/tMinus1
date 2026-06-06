import { AuthTabView } from "@components/feature/auth/tab-view";
import { AppScreenView } from "@components/shared/app-view";

export default function Index() {
  return (
    <AppScreenView useViewAsScrollView hasScroll={false} padding={{horizontal: 23}}>
      <AuthTabView />
    </AppScreenView>
  );
}
