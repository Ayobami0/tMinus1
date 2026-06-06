import { globalStyles } from "@common/style";
import { TransactionData } from "@common/types";
import { AppText } from "@components/shared/app-text";
import { View } from "react-native";

export type UserActivityCardProps = {
  activity: TransactionData;
};

export function UserActivityCard({ activity }: UserActivityCardProps) {
  return (
    <View style={[globalStyles.row]}>
      <View style={[globalStyles.circle]}></View>
      <View>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
      </View>
      <View>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
        <AppText>{activity.id}</AppText>
      </View>
    </View>
  );
}
