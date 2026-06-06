import ProfileView from "@components/feature/home/profile-view";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { AppButton } from "@components/shared/app-button";
import { View } from "react-native";
import { useState } from "react";
import lodash from "lodash";
import { useUpdateMeMutation } from "@store/api/user";
import Toast from "react-native-toast-message";
import { formatErrorMessage } from "@common/helpers";
import { setUser } from "@store/session/sessionSlice";
import { useLocalSearchParams } from "expo-router";

export default function ProfileEdit() {
  const { focus } = useLocalSearchParams();

  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.session.user);
  const [editedUser, setEditedUser] = useState(user);
  const [updateMe, { isLoading }] = useUpdateMeMutation();

  console.log(user);
  const hasChanges = () => {
    return !lodash.isEqual(editedUser, user);
  };

  const saveChanges = async () => {
    if (!editedUser) return;
    if (!hasChanges()) return;
    try {
      const { data: updatedUser } = await updateMe({ ...editedUser }).unwrap();
      Toast.show({
        type: "success",
        text1: "Update successful",
        text2: "Your profile has been updated.",
      });
      dispatch(setUser(updatedUser));
    } catch (e) {
      const error = formatErrorMessage(e);
      console.log(error);
      Toast.show({
        type: "error",
        text1: error.error,
        text2: error.message,
      });
    }
  };

  return (
    <ProfileView
      title="Edit Profile"
      user={editedUser}
      isEditing
      onEditChange={setEditedUser}
      initialFocus={focus as "avatar" | "name" | "email" | "phone"}
    >
      <View style={{ flexDirection: "row", gap: 8, marginTop: 60 }}>
        <AppButton variant="secondary" onPress={() => {}}>
          Cancel
        </AppButton>
        <AppButton
          disabled={isLoading || !hasChanges()}
          loading={isLoading}
          onPress={saveChanges}
        >
          Save Changes
        </AppButton>
      </View>
    </ProfileView>
  );
}
