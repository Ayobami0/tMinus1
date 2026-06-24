import { Colors } from "@common/colors";
import { Children } from "react";
import { FlatList, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

export function DefaultSeparator() {
  return <View style={style.defaultSeparator} />;
}

export function SpaceSeparator() {
  return <View style={style.spaceSeparator} />;
}

export type SeparatorType = "default" | "space" | "none";

export type AppSeparatedViewProps = {
  style?: StyleProp<ViewStyle>;
  separator?: SeparatorType;
  isScrollable?: boolean;
  children: React.ReactNode;
  emptyComponent?: React.ComponentType;
  direction?: "horizontal" | "vertical";
  contentContainerStyle?: StyleProp<ViewStyle>;
  refreshControl?: React.ReactElement<any>;
};

export function AppSeparatedView({
  children,
  separator,
  style,
  isScrollable = false,
  emptyComponent,
  direction = "vertical",
  contentContainerStyle,
  refreshControl,
}: AppSeparatedViewProps) {
  const childrenArray = Children.toArray(children);
  let SeparatorComponent: React.ReactNode | null = <DefaultSeparator />;

  if (separator === "none") SeparatorComponent = null;
  else if (separator === "space") SeparatorComponent = <SpaceSeparator />;

  return (
    <FlatList
      refreshControl={refreshControl}
      horizontal={direction === "horizontal"}
      style={[{ overflow: "visible" }, style]}
      contentContainerStyle={[
        { overflow: "visible" },
        contentContainerStyle,
      ]}
      removeClippedSubviews={false}
      ListEmptyComponent={emptyComponent}
      scrollEnabled={isScrollable}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => SeparatorComponent}
      data={childrenArray}
      renderItem={({ item }) => <>{item}</>}
    />
  );
}

const style = StyleSheet.create({
  defaultSeparator: {
    height: 1,
    marginVertical: 10,
    backgroundColor: Colors.hairlineBorder,
  },
  spaceSeparator: {
    width: 8,
    height: 8,
  },
});
