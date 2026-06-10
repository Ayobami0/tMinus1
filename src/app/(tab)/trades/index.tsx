import { Colors } from "@common/colors";
import { globalStyles } from "@common/style";
import { MarketTrade, OrderBookLevel } from "@common/types";
import CandleChartScaffold from "@components/feature/trades/candle-stick-scaffold";
import { EssentialsSwapSvg } from "@components/icons";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import TabHeader from "@components/shared/tab-header";
import {
  useGetAssetCandlesQuery,
  useGetAssetDetailQuery,
  useGetAssetOrderBookQuery,
  useGetAssetTradesQuery,
} from "@store/api/market";
import { open } from "@store/bottom-sheet/bottomSheetSlice";
import { useAppDispatch } from "@store/hooks";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type Interval = "1m" | "5m" | "15m" | "1h" | "1d";

export default function Trades() {
  const [interval, setInterval] = useState<Interval>("1m");
  const { symbol } = useLocalSearchParams<{ symbol?: string }>();
  const [activeTab, setActiveTab] = useState<"book" | "trades">("book");

  const { data: assetData } = useGetAssetDetailQuery(symbol ?? "BTC", {
    pollingInterval: 3000,
  });
  const { data, isLoading } = useGetAssetCandlesQuery(
    { symbol: symbol ?? "BTC", interval: interval },
    { pollingInterval: 3000 },
  );

  const { data: bookData } = useGetAssetOrderBookQuery(
    { symbol: symbol ?? "BTC" },
    { pollingInterval: 3000 },
  );

  const { data: tradesData } = useGetAssetTradesQuery(
    { symbol: symbol ?? "BTC" },
    { pollingInterval: 3000 },
  );

  const slicedData = data?.slice(0, 30);

  const isNegative = assetData?.change24h ?? 0 < 0;

  const dispatch = useAppDispatch();

  const openBottomSheet = (action: "buy" | "sell") => {
    dispatch(
      open({
        mode: action,
        fromAsset: assetData,
        toAsset: undefined,
      }),
    );
  };

  return (
    <AppScreenView
      hasSafeArea={false}
      hasScroll
      header={<TabHeader isTradeView symbol={symbol} />}
      background={Colors.onSecondary}
    >
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 20,
          backgroundColor: Colors.surface,
        }}
      >
        <View style={[globalStyles.row, { gap: 8 }]}>
          <AppText size={28} variant="bold" color={Colors.onSecondary}>
            {assetData?.priceUsd}
          </AppText>
          <AppText
            color={isNegative ? Colors.error : Colors.success}
          >{`${isNegative ? "-" : "+"}${assetData?.change24h}%`}</AppText>
        </View>
        <View style={[globalStyles.row, { gap: 4 }]}>
          <EssentialsSwapSvg />
          <AppText color={Colors.text}>{assetData?.symbol}/USD</AppText>
        </View>
      </View>
      <CandleChartScaffold data={slicedData ?? []} isLoading={isLoading} />
      <View>
        <View style={{ flexDirection: "row" }}>
          {["1m", "5m", "15m", "1h", "1d"].map((v, i) => (
            <TouchableOpacity
              key={v}
              onPress={() => setInterval(v as Interval)}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 28,
                backgroundColor: interval === v ? "#252E35" : Colors.surface,
                flex: 1,
                alignItems: "center",
                borderRightWidth: i !== 4 ? 1 : 0,
                borderRightColor: Colors.hairlineBorder,
              }}
            >
              <AppText
                size={12}
                color={interval === v ? Colors.onSecondary : Colors.outlined}
              >
                {v}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.buySellContainer}>
          <TouchableOpacity
            style={styles.buyButton}
            onPress={() => openBottomSheet("buy")}
          >
            <AppText size={14} color={Colors.onPrimary}>
              Buy
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.sellButton}
            onPress={() => openBottomSheet("sell")}
          >
            <AppText size={14} color={Colors.onPrimary}>
              Sell
            </AppText>
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === "book" && styles.activeTab]}
            onPress={() => setActiveTab("book")}
          >
            <AppText
              size={14}
              color={activeTab === "book" ? Colors.surface : Colors.text}
            >
              Order Books
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === "trades" && styles.activeTab,
            ]}
            onPress={() => setActiveTab("trades")}
          >
            <AppText
              size={14}
              color={activeTab === "trades" ? Colors.surface : Colors.text}
            >
              Market Trades
            </AppText>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          {activeTab === "book" ? (
            <View style={[globalStyles.row]}>
              <BookComponent isAsk={false} data={bookData?.data.bids ?? []} />
              <BookComponent isAsk={true} data={bookData?.data.asks ?? []} />
            </View>
          ) : (
            <MarketTradesComponent data={tradesData?.data ?? []} />
          )}
        </View>
      </View>
    </AppScreenView>
  );
}

function MarketTradesComponent({ data }: { data: MarketTrade[] }) {
  return (
    <View style={{ padding: 16 }}>
      <View
        style={[
          globalStyles.row,
          {
            justifyContent: "space-between",
            marginBottom: 12,
          },
        ]}
      >
        <AppText color={Colors.outlined} size={12}>
          Price (USD)
        </AppText>
        <AppText color={Colors.outlined} size={12}>
          Amount
        </AppText>
        <AppText color={Colors.outlined} size={12}>
          Time
        </AppText>
      </View>
      <View style={{ gap: 4 }}>
        {data.map((trade, i) => (
          <View
            key={i}
            style={[
              globalStyles.row,
              { justifyContent: "space-between", marginBottom: 12 },
            ]}
          >
            <AppText
              color={trade.side === "buy" ? Colors.success : Colors.error}
              size={14}
            >
              ${trade.priceUsd}
            </AppText>
            <AppText size={14}>{trade.amount.toFixed(3)}</AppText>
            <AppText color={Colors.text} size={12}>
              {new Date(trade.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              })}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function BookComponent({
  isAsk,
  data,
}: {
  isAsk: boolean;
  data: OrderBookLevel[];
}) {
  return (
    <View
      style={{
        flex: 1,
        borderColor: Colors.withOp(Colors.surface, 0.05),
        borderRightWidth: !isAsk ? 0.5 : 0,
        borderLeftWidth: isAsk ? 0.5 : 0,
      }}
    >
      <AppText
        style={{
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: Colors.withOp(Colors.surface, 0.05),
          paddingVertical: 6,
          paddingHorizontal: 16,
        }}
      >
        {isAsk ? "Ask" : "Bid"}
      </AppText>
      <View style={{ margin: 12, marginBottom: 0 }}>
        {data.map((e, i) => (
          <View style={[globalStyles.row, styles.bookComponent]} key={i}>
            <AppText color={Colors.surface}>{e.priceUsd}</AppText>
            <AppText color={!isAsk ? Colors.success : Colors.error}>
              {e.amount}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bookComponent: {
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 2,
  },
  buySellContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buyButton: {
    backgroundColor: Colors.success,
    paddingVertical: 15,
    flex: 1,
    alignItems: "center",
  },
  sellButton: {
    backgroundColor: Colors.error,
    paddingVertical: 15,
    flex: 1,
    alignItems: "center",
  },
  tabContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.secondary,
    borderBottomWidth: 1,
    borderColor: Colors.withOp(Colors.surface, 0.05),
  },
  tabButton: {
    paddingVertical: 16,
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.onSecondary,
  },
  activeTab: {
    backgroundColor: "#F1F4F6",
  },
});
