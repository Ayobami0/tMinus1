import { Colors } from "@common/colors";
import { globalStyles } from "@common/style";
import { AppText } from "@components/shared/app-text";
import { FontAwesome6 } from "@expo/vector-icons";
import { ReactNode } from "react";
import { Pressable, View } from "react-native";

export type SectionTileProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
  surfix?: ReactNode;
};

export function SectionTile({
  title,
  subtitle,
  onPress,
  surfix,
}: SectionTileProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[globalStyles.row, { gap: 12, paddingVertical: 12 }]}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <AppText size={16} variant="bold" color={Colors.onSecondary}>
          {title}
        </AppText>
        <AppText size={12}>{subtitle}</AppText>
      </View>
      {surfix}
    </Pressable>
  );
}
