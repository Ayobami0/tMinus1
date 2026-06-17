import { Colors } from "@common/colors";
import { UserActivityCard } from "@components/feature/activity/user-activity-card";
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import TabHeader from "@components/shared/tab-header";
import { useGetTransactionsQuery } from "@store/api/wallet";
import { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { TransactionType } from "@common/types";

type FilterType = "all" | TransactionType;

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Deposit", value: "deposit" },
  { label: "Withdrawal", value: "withdrawal" },
  { label: "Buy", value: "buy" },
  { label: "Sell", value: "sell" },
  { label: "Swap", value: "swap" },
];

export default function Activity() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const { isLoading, data } = useGetTransactionsQuery(
    {
      type: activeFilter === "all" ? undefined : activeFilter,
    },
    { refetchOnMountOrArgChange: true },
  );

  console.log(data);

  const transactions = data?.data ?? [];
  return (
    <AppScreenView
      header={<TabHeader />}
      useViewAsScrollView
      hasSafeArea={false}
    >
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        >
          {FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter.value}
              style={[
                styles.filterPill,
                activeFilter === filter.value && styles.filterPillActive,
              ]}
              onPress={() => setActiveFilter(filter.value)}
            >
              <AppText
                size={14}
                color={
                  activeFilter === filter.value
                    ? Colors.onPrimary
                    : Colors.onSurface
                }
              >
                {filter.label}
              </AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        {isLoading ? (
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <AppText>Loading...</AppText>
          </View>
        ) : (
          <AppSeparatedView
            style={{ flex: 1 }}
            isScrollable={true}
            emptyComponent={() => (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AppText
                  variant="bold"
                  size={16}
                  color={Colors.onSecondary}
                  style={{ paddingVertical: 30 }}
                >
                  No activity found
                </AppText>
              </View>
            )}
          >
            {transactions.map((transaction) => (
              <UserActivityCard key={transaction.id} activity={transaction} />
            ))}
          </AppSeparatedView>
        )}
      </View>
    </AppScreenView>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
  filterPill: {
    paddingHorizontal: 24,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: Colors.background,
  },
  filterPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
});
