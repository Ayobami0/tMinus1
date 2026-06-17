import { Colors } from "@common/colors";
import { AppText } from "@components/shared/app-text";
import { View } from "react-native";

export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View style={{ gap: 8 }}>
      <AppText size={24} variant="bold" color={Colors.onSecondary}>
        {title}
      </AppText>
      <AppText variant="regular">{subtitle}</AppText>
    </View>
  );
}
