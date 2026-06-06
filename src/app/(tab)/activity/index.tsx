import { Colors } from "@common/colors";
import { UserActivityCard } from "@components/feature/activity/user-activity-card";
import { AppCircularLoader } from "@components/shared/app-loader";
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import TabHeader from "@components/shared/tab-header";
import { useGetTransactionsQuery } from "@store/api/wallet";
import { View } from "react-native";

export default function Activity() {
  const { isLoading, data } = useGetTransactionsQuery();

  const transactions = data?.data ?? [];

  return (
    <AppScreenView
      header={<TabHeader />}
      useViewAsScrollView
      hasSafeArea={false}
      padding={{ horizontal: 20 }}
    >
      <AppText
        variant="bold"
        size={18}
        color={Colors.onSecondary}
        style={{ paddingVertical: 30 }}
      >
        Recent Activity
      </AppText>
      {isLoading ? (
      <AppText>Loading...</AppText>
      ) : (
        <AppSeparatedView
          style={{ flex: 1 }}
          isScrollable={true}
          emptyComponent={() => (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <AppText
                variant="bold"
                size={16}
                color={Colors.onSecondary}
                style={{ paddingVertical: 30 }}
              >
                No activity yet
              </AppText>
            </View>
          )}
        >
          {transactions.map((transaction) => (
            <UserActivityCard key={transaction.id} activity={transaction} />
          ))}
        </AppSeparatedView>
      )}
    </AppScreenView>
  );
}
