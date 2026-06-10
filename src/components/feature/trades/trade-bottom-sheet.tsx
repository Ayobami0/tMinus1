import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useEffect, useRef, useState } from "react";
import { close } from "@store/bottom-sheet/bottomSheetSlice";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { AppText } from "@components/shared/app-text";
import { Colors } from "@common/colors";
import { AppButton } from "@components/shared/app-button";
import { EssentialsAddSvg, EssentialsMinusSvg } from "@components/icons";
import { AppDivider } from "@components/shared/app-divider";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
} from "react-native";
import { globalStyles } from "@common/style";
import { useCreateQuoteMutation } from "@store/api/trade";
import Toast from "react-native-toast-message";
import { formatErrorMessage } from "@common/helpers";
import { Asset } from "@common/types";
import { useGetWalletQuery } from "@store/api/wallet";

export function TradeBottomSheet() {
  const dispatch = useAppDispatch();
  const { isOpen, mode, fromAsset, toAsset } = useAppSelector(
    (state) => state.bottomSheet,
  );

  const ref = useRef<BottomSheet>(null);

  useEffect(() => {
    if (isOpen) {
      ref.current?.snapToIndex(1);
    } else {
      ref.current?.close();
    }
  }, [isOpen]);

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={["30%", "70%"]}
      enableOverDrag={false}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: Colors.surface }}
      onClose={() => dispatch(close())}
    >
      <BottomSheetView>
        <TradeQuoteSheet
          action={mode ?? "buy"}
          asset={{
            from: fromAsset,
            to: toAsset,
          }}
        />
      </BottomSheetView>
    </BottomSheet>
  );
}

function TradeQuoteSheet({
  action,
  asset,
}: {
  asset: { from?: Asset; to?: Asset };
  action: "buy" | "sell";
}) {
  const [createQuote, { isLoading }] = useCreateQuoteMutation();
  const { data, isLoading: isWalletLoading } = useGetWalletQuery();
  const [quantity, setQuantity] = useState(0);

  const quantitySwapable =
    data?.data.portfolioValueUsd ?? 0 / (asset.from?.priceUsd ?? 1);

  const generateQuote = async () => {
    try {
      const { data: quote } = await createQuote({
        type: action === "buy" ? "buy" : "sell",
        fromAmount: quantity,
        fromAsset: asset.from?.symbol ?? action === "sell" ? "BTC" : "USDT",
        toAsset: asset.to?.symbol ?? action === "buy" ? "BTC" : "USDT",
      }).unwrap();
      console.log(quote);
    } catch (e) {
      console.log(e);
      const error = formatErrorMessage(e);
      Toast.show({
        type: "error",
        text1: "Unable to generate quote",
        text2: error.message,
      });
    }
  };

  return (
    <View style={{ gap: 12 }}>
      <View
        style={[
          globalStyles.alignEnd,
          {
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            gap: 4,
          },
        ]}
      >
        <AppText size={14}>AVAILABLE:</AppText>
        <AppText size={14} color={Colors.onSecondary}>
          {isWalletLoading ? "Loading..." : data?.data.portfolioValueUsd}
        </AppText>
        <AppText size={14}>USDT</AppText>
      </View>
      <AppDivider color={Colors.hairlineBorder} />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: Colors.background,
          marginHorizontal: 16,
          paddingVertical: 20,
          borderRadius: 16,
          padding: 5,
          paddingLeft: 16,
        }}
      >
        <AppText>Price:</AppText>
        <AppText style={styles.value}>
          {asset.from?.priceUsd.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </AppText>
      </View>

      <QuantitySelector
        initialQuantity={quantitySwapable}
        maxValue={quantitySwapable}
        onQuantityChange={(q) => setQuantity(q)}
      />

      <View
        style={[
          globalStyles.row,
          globalStyles.alignEnd,
          { marginHorizontal: 16 },
        ]}
      >
        <AppText size={14}>TOTAL:</AppText>
      </View>

      <AppButton
        loading={isLoading}
        style={{ marginHorizontal: 16, marginVertical: 30 }}
        variant="outline"
        onPress={generateQuote}
      >
        Generate Quote
      </AppButton>
    </View>
  );
}

function ActionButtons({
  onIncrement,
  onDecrement,
}: {
  onIncrement: () => void;
  onDecrement: () => void;
}) {
  return (
    <View style={{ flexDirection: "row" }}>
      <TouchableOpacity
        style={{
          justifyContent: "center",
          alignItems: "center",
          borderBottomLeftRadius: 16,
          borderTopLeftRadius: 16,
          padding: 8,
        }}
      >
        <EssentialsAddSvg color={Colors.outlined} />
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          justifyContent: "center",
          alignItems: "center",
          borderBottomRightRadius: 16,
          borderTopRightRadius: 16,
          padding: 8,
        }}
      >
        <EssentialsMinusSvg color={Colors.outlined} />
      </TouchableOpacity>
    </View>
  );
}

const PERCENTAGES = [25, 50, 75, 100];

export default function QuantitySelector({
  maxValue,
  initialQuantity,
  onQuantityChange,
}: {
  maxValue?: number;
  initialQuantity?: number;
  onQuantityChange?: (quantity: number) => void;
}) {
  const [quantity, setQuantity] = useState(initialQuantity ?? (maxValue ?? 0) * 0.5);
  const [activePercent, setActivePercent] = useState<number | null>(50);

  const handlePercent = (pct: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setQuantity((pct / 100) * (maxValue ?? 0));
    setActivePercent(pct);
  };

  const handleIncrement = () => {
    const newQuantity = Math.min(quantity + (maxValue ?? 0) * 0.01, maxValue ?? 0);
    setQuantity(newQuantity);
    onQuantityChange?.(newQuantity);
    setActivePercent(null);
  };

  const handleDecrement = () => {
    const newQuantity = Math.max(quantity - (maxValue ?? 0) * 0.01, 0);
    setQuantity(newQuantity);
    onQuantityChange?.(newQuantity);
    setActivePercent(null);
  };

  return (
    <View style={styles.quantitySelector}>
      <View style={styles.topRow}>
        <AppText style={styles.label}>Quantity</AppText>
        <AppText style={styles.value}>
          {quantity.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </AppText>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={{
              justifyContent: "center",
              alignItems: "center",
              borderBottomLeftRadius: 16,
              borderTopLeftRadius: 16,
              padding: 8,
            }}
            onPress={handleIncrement}
            activeOpacity={0.7}
          >
            <EssentialsAddSvg color={Colors.outlined} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDecrement}
            activeOpacity={0.7}
            style={{
              justifyContent: "center",
              alignItems: "center",
              borderBottomRightRadius: 16,
              borderTopRightRadius: 16,
              padding: 8,
            }}
          >
            <EssentialsMinusSvg color={Colors.outlined} />
          </TouchableOpacity>
        </View>
      </View>
      <AppDivider color={Colors.withOp(Colors.surface, 0.5)} />
      <View style={styles.percentRow}>
        {PERCENTAGES.map((pct) => (
          <TouchableOpacity
            key={pct}
            onPress={() => handlePercent(pct)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.percentPill,
                activePercent === pct && styles.percentPillActive,
              ]}
            >
              <AppText
                style={[
                  styles.percentText,
                  activePercent === pct && styles.percentTextActive,
                ]}
              >
                {pct}%
              </AppText>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  quantitySelector: {
    alignItems: "stretch",
    backgroundColor: Colors.background,
    marginHorizontal: 16,
    borderRadius: 16,
    paddingVertical: 16,
    paddingTop: 6,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  label: {
    color: "#8a8f9b",
    fontSize: 15,
    fontWeight: "500",
    letterSpacing: 0.3,
    flex: 1,
  },
  value: {
    color: "#e8eaf0",
    fontSize: 22,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginRight: 16,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 8,
  },
  percentRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  percentPill: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    backgroundColor: "transparent",
  },
  percentPillActive: {
    backgroundColor: "#2e3440",
  },
  percentText: {
    color: "#5a6070",
    fontSize: 13,
    fontWeight: "500",
  },
  percentTextActive: {
    color: "#c8cdd8",
  },
});
