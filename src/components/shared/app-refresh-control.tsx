import React from "react";
import { RefreshControl, RefreshControlProps } from "react-native";
import { Colors } from "@common/colors";

interface AppRefreshControlProps extends Omit<RefreshControlProps, "colors" | "tintColor"> {
  refreshing: boolean;
  onRefresh: () => void;
}

export function AppRefreshControl({ refreshing, onRefresh, ...props }: AppRefreshControlProps) {
  return (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={[Colors.primary]}
      tintColor={Colors.primary}
      progressBackgroundColor={Colors.secondary}
      {...props}
    />
  );
}
