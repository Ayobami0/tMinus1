import { Colors } from "@common/colors";
import { User } from "@common/types";
import { EssentialsArrowSvg, EssentialsCameraPlusSvg } from "@components/icons";
import AppAvatar from "@components/shared/app-avatar";
import { AppHeader } from "@components/shared/app-header";
import { AppSeparatedView } from "@components/shared/app-separated-view";
import { AppText } from "@components/shared/app-text";
import { AppScreenView } from "@components/shared/app-view";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Pressable, TextInput, TouchableOpacity, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export type ProfileViewProps = {
  isEditing?: boolean;
  title: string;
  user?: User | null;
  children?: React.ReactNode;
  onEditChange?: (user: User | null) => void;
  initialFocus?: "avatar" | "name" | "email" | "phone";
};

export default function ProfileView({
  isEditing,
  title,
  user,
  children: extras,
  onEditChange,
  initialFocus,
}: ProfileViewProps) {
  const mobileRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);

  useEffect(() => {
    switch (initialFocus) {
      case "email":
        emailRef.current?.focus();
        break;
      case "phone":
        mobileRef.current?.focus();
        break;
    }
  }, [initialFocus]);

  const onSettings = () => {
    router.push("/settings");
  };

  return (
    <AppScreenView
      useViewAsScrollView
      padding={{ horizontal: 20 }}
      header={
        <View style={{ height: 260, position: "relative" }}>
          <LinearGradient
            colors={["#1B232A00", "#5ED5A810"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ height: 175 }}
          >
            <AppHeader
              transparent
              onlyShowBackButton
              showTitle
              title={title}
              actions={
                !isEditing ? (
                  <View>
                    <FontAwesome
                      name="cog"
                      size={24}
                      color={Colors.outlined}
                      onPress={onSettings}
                    />
                  </View>
                ) : null
              }
            />
          </LinearGradient>
          <View
            style={{
              alignItems: "center",
              position: "absolute",
              bottom: 0,
              right: 0,
              left: 0,
              gap: 14,
            }}
          >
            <AppAvatar
              radius={55}
              src={user?.avatarUrl}
              position={{ bottom: 0, right: 0 }}
              child={
                isEditing && (
                  <Pressable
                    onPress={() => {
                      ImagePicker.launchImageLibraryAsync({
                        mediaTypes: "images",
                        allowsEditing: true,
                        quality: 1,
                      }).then((result) => {
                        if (!result.canceled && user) {
                          onEditChange?.({
                            ...user,
                            avatarUrl: result.assets[0].uri,
                          });
                        }
                      });
                    }}
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 100,
                      backgroundColor: "#203234",
                      width: 36,
                      height: 36,
                    }}
                  >
                    <EssentialsCameraPlusSvg />
                  </Pressable>
                )
              }
            />
            {isEditing ? (
              <ProfileEditInput
                value={user?.fullName ?? ""}
                onChange={(value) => {
                  if (!user) return;
                  onEditChange?.({ ...user, fullName: value });
                }}
                textStyle={{
                  weight: "bold",
                  size: 18,
                  color: Colors.onSecondary,
                }}
              />
            ) : (
              <AppText size={18} variant="bold" color={Colors.onSecondary}>
                {user?.fullName}
              </AppText>
            )}
          </View>
        </View>
      }
    >
      <View>
        {isEditing ? (
          <View style={{ gap: 14 }}>
            <ProfileEditInput
              hint="Email"
              ref={emailRef}
              value={user?.email ?? ""}
              onChange={(value) => {
                if (!user) return;
                onEditChange?.({ ...user, email: value });
              }}
            />
            <ProfileEditInput
              hint="Mobile Number"
              ref={mobileRef}
              value={user?.phone ?? ""}
              onChange={(value) => {
                if (!user) return;
                onEditChange?.({ ...user, phone: value });
              }}
            />
          </View>
        ) : (
          <AppSeparatedView>
            <Spacer title="Email" value={user?.email ?? ""} />
            <Spacer title="Phone" value={user?.phone ?? ""} />
          </AppSeparatedView>
        )}
      </View>
      {extras && <View style={{ flex: 1 }}>{extras}</View>}
    </AppScreenView>
  );
}

function Spacer({ title, value }: { title: string; value: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <AppText style={{ flex: 1 }} color={Colors.text}>
        {title}
      </AppText>
      <AppText color={Colors.outlined}>{value}</AppText>
      <TouchableOpacity
        onPress={() => {
          router.push(`/profile-edit?focus=${title.toLocaleLowerCase()}`);
        }}
      >
        <EssentialsArrowSvg />
      </TouchableOpacity>
    </View>
  );
}

function ProfileEditInput({
  hint,
  value,
  onChange,
  textStyle = { weight: "regular", color: Colors.onSecondary },
  ref,
}: {
  onChange?: (value: string) => void;
  hint?: string;
  value: string;
  ref?: React.RefObject<TextInput | null>;
  textStyle?: {
    color?: string;
    weight: "light" | "bold" | "regular" | "medium";
    size?: number;
  };
}) {
  const [isFocused, setIsFocused] = useState(false);

  const onFocus = () => {
    setIsFocused(true);
  };
  const onBlur = () => {
    setIsFocused(false);
  };

  return (
    <View
      style={{
        gap: 18,
        marginBottom: 10,
        borderBottomWidth: 1,
        paddingBottom: 8,
        borderBottomColor: isFocused
          ? Colors.onSecondary
          : Colors.hairlineBorder,
      }}
    >
      {hint && <AppText>{hint}</AppText>}
      <TextInput
        ref={ref}
        onFocus={onFocus}
        onBlur={onBlur}
        onChangeText={onChange}
      >
        <AppText
          size={textStyle.size}
          variant={textStyle?.weight}
          color={textStyle?.color}
        >
          {value}
        </AppText>
      </TextInput>
    </View>
  );
}
