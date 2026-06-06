import { AppText } from "@components/shared/app-text";
import { Dimensions, Pressable, ScrollView, View } from "react-native";
import { useEffect, useRef, useState } from "react";
import { Colors } from "@common/colors";
import { AppButton } from "@components/shared/app-button";
import { AppTextInput } from "@components/shared/app-text-input";
import { useSubmitKycMutation } from "@store/api/auth";
import Toast from "react-native-toast-message";
import { formatErrorMessage } from "@common/helpers";
import { Control, useForm } from "react-hook-form";
import { KycFormData, KycScmema } from "@common/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppDropdown } from "@components/shared/app-dropdown";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";

export type KycStage =
  | "identity"
  | "documentUpload"
  | "selfieUpload"
  | "review"
  | "resultSuccess"
  | "resultFailed"
  | "resultPending";

export type KYCVerificationViewProps = {
  initialStage?: KycStage;
};

const { width } = Dimensions.get("window");

const flow: KycStage[] = [
  "identity",
  "documentUpload",
  "selfieUpload",
  "review",
];

const stageMap: Record<KycStage, number> = {
  identity: 0,
  documentUpload: 1,
  selfieUpload: 2,
  review: 3,
  resultSuccess: 4,
  resultFailed: 4,
  resultPending: 4,
};

const indicatorMap: Record<KycStage, number> = {
  identity: 0,

  documentUpload: 1,
  selfieUpload: 1,

  review: 2,

  resultSuccess: 2,
  resultFailed: 2,
  resultPending: 2,
};

const stageTitleMap: Record<KycStage, string> = {
  identity: "Verify to unlock limits",
  documentUpload: "Upload your document",
  selfieUpload: "Upload your selfie",
  review: "Review submission",
  resultSuccess: "Verification approved",
  resultFailed: "Review needs attention",
  resultPending: "Review in progress",
};

const stageSubtitleMap: Record<KycStage, string> = {
  identity:
    "Complete identity verification from inside the app before high-value trading or withdrawals.",
  documentUpload:
    "Use a clear photo. All corners should be visible and text readable.",
  selfieUpload:
    "Take a clear selfie so compliance can compare your face with your document.",
  review: "Check the details and files before sending them for admin review.",
  resultSuccess: "Your account limits have been upgraded.",
  resultFailed: "Compliance could not approve your submission yet.",
  resultPending: "Your identity submission has been sent for manual review.",
};

const stageButtonMap: Record<KycStage, string> = {
  identity: "Continue",
  documentUpload: "Upload and Continue",
  selfieUpload: "Upload selfie",
  review: "Submit for review",
  resultSuccess: "Start a trade",
  resultFailed: "Resubmit documents",
  resultPending: "Back to Home",
};

export default function KYCVerificationView({
  initialStage = "identity",
}: KYCVerificationViewProps) {
  const scrollRef = useRef<ScrollView>(null);
  const [stage, setStage] = useState<KycStage>(initialStage);
  const [submit, { isLoading }] = useSubmitKycMutation();
  const {
    control,
    getValues,
    formState: { isValid },
  } = useForm<KycFormData>({
    resolver: zodResolver(KycScmema),
    defaultValues: {
      legalName: "",
      country: "",
      documentNumber: "",
    },
  });

  useEffect(() => {
    const index = stageMap[stage] ?? 0;

    scrollRef.current?.scrollTo({
      x: index * width,
      animated: true,
    });
  }, [stage]);

  const onButtonPress = async () => {
    const currentIndex = flow.indexOf(stage);

    if (stage === "resultPending" || stage === "resultSuccess") {
      router.dismissTo("/(tab)/home");
      return;
    }

    if (currentIndex < flow.length - 1) {
      if (stage === "identity") {
        if (!isValid) return;
      }
      setStage(flow[currentIndex + 1]);
      return;
    }

    try {
      const values = getValues();

      await submit({
        country: values.country,
        selfieImageUrl: "",
        documentImageUrl: "",
        documentNumber: values.documentNumber,
        legalName: values.legalName,
        documentType: values.documentType,
      }).unwrap();
      setStage("resultPending");
    } catch (e) {
      const error = formatErrorMessage(e);
      Toast.show({ type: "error", text1: error.error, text2: error.message });
    }
  };

  const progressIndex = indicatorMap[stage] ?? 0;

  return (
    <View>
      <View style={{ paddingHorizontal: 20 }}>
        <StageHeader
          title={stageTitleMap[stage]}
          subtitle={stageSubtitleMap[stage]}
        />
        <StageIndicator index={progressIndex} />
      </View>

      <View style={{ flex: 1 }}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
        >
          <View style={{ width }}>
            <IdentityStage control={control as any} />
          </View>

          <View style={{ width }}>
            <UploadDocumentStage />
          </View>

          <View style={{ width }}>
            <SelfieUploadStage />
          </View>

          <View style={{ width }}>
            <ReviewStage />
          </View>

          <View style={{ width }}>
            <ResultStage />
          </View>
        </ScrollView>
      </View>
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <AppButton
          disabled={stage === "identity" && !isValid}
          onPress={onButtonPress}
          loading={isLoading}
        >
          {stageButtonMap[stage]}
        </AppButton>
      </View>
    </View>
  );
}

function IdentityStage({ control }: { control: Control }) {
  return (
    <View style={{ flex: 1, gap: 16, marginHorizontal: 20 }}>
      <AppTextInput
        placeholder="Legal Name"
        control={control}
        name="legalName"
      />
      <AppTextInput placeholder="Country" control={control} name="country" />
      <AppDropdown
        options={[
          { label: "Passport", value: "passport" },
          { label: "Driver's License", value: "drivers_license" },
          { label: "National ID Card", value: "national_id" },
        ]}
        placeholder="Document type"
        control={control}
        name="documentType"
      />
      <AppTextInput
        placeholder="Document number"
        control={control}
        name="documentNumber"
      />
      <View
        style={{
          marginTop: 56,
          marginBottom: 96,
        }}
      >
        <InfoCard
          withIcon={
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: Colors.withOp("#DB9E38", 0.35),
              }}
            >
              <AppText color="#DB9E38" size={16}>
                !
              </AppText>
            </View>
          }
          body="Mismatched details can delay approval or require resubmission."
        />
      </View>
    </View>
  );
}

function UploadDocumentStage() {
  const [view, setView] = useState<"front" | "back">("front");

  return (
    <View style={{ gap: 16, marginHorizontal: 20 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: Colors.secondary,
          borderRadius: 8,
          padding: 4,
        }}
      >
        <TabButton
          label="Front"
          active={view === "front"}
          onPress={() => setView("front")}
        />
        <TabButton
          label="Back"
          active={view === "back"}
          onPress={() => setView("back")}
        />
      </View>

      <Pressable
        onPress={() => {}}
        style={{
          height: 180,
          borderRadius: 12,
          backgroundColor: Colors.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppText variant="bold">
          Tap to upload {view === "front" ? "front" : "back"} of document
        </AppText>
        <AppText style={{ marginTop: 6 }} color={Colors.onSurface}>
          Take a clear photo or upload from gallery
        </AppText>
      </Pressable>

      <View
        style={{
          padding: 20,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          borderRadius: 10,
          backgroundColor: Colors.background,
        }}
      >
        <AppText variant="bold">Accepted formats</AppText>
        <AppText style={{ marginTop: 4 }} color={Colors.onSurface}>
          JPG, PNG
        </AppText>
      </View>
    </View>
  );
}

function SelfieUploadStage() {
  return (
    <View style={{ marginHorizontal: 20 }}>
      <View style={{ gap: 12 }}>
        {[
          "Good Lighting",
          "No sunglasses or masks",
          "Use your own document",
        ].map((item, index) => (
          <SelfiePreparationCard key={index} content={item} />
        ))}
      </View>
    </View>
  );
}

function ReviewStage() {
  return (
    <View style={{ marginHorizontal: 20, gap: 32 }}>
      <View style={{ gap: 12 }}>
        <ReviewInfoCard title="Legal name" subtitle="" />
        <ReviewInfoCard title="Country" subtitle="" />
        <ReviewInfoCard title="Document" subtitle="" />
        <ReviewInfoCard title="Document image" subtitle="Uploaded" />
        <ReviewInfoCard title="Selfie image" subtitle="Uploaded" />
      </View>
      <InfoCard body="After submission your status changes to pending and trade/withdraw remain locked until approved." />
    </View>
  );
}

function ResultStage() {
  // TODO: Display result based on state. Pending by default
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <View
        style={{
          alignItems: "center",
          gap: 12,
          paddingHorizontal: 20,
          paddingBottom: 80,
        }}
      >
        <View
          style={{
            backgroundColor: "#DB9E382E",
            width: 150,
            height: 150,
            borderRadius: 100,
            padding: 28,
          }}
        >
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: Colors.background,
              height: "100%",
              width: "100%",
              borderRadius: 100,
            }}
          >
            <FontAwesome6 name="ellipsis" size={32} color="#DB9E38" />
          </View>
        </View>
        <AppText size={24} variant="bold" color={Colors.onSecondary}>
          Pending Review
        </AppText>
        <AppText
          size={14}
          variant="regular"
          style={{ textAlign: "center" }}
          color={Colors.outlined}
        >
          You can browse markets while we review your documents. Trading and
          withdrawals stay locked.
        </AppText>
      </View>
      <View style={{ gap: 16 }}>
        <ReviewInfoCard title="Current level" subtitle="Review" />
        <ReviewInfoCard title="Sandbox Deposit" subtitle="$250 max" />
      </View>
    </View>
  );
}

function StageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ gap: 8 }}>
      <AppText size={20} variant="bold" color={Colors.onSecondary}>
        {title}
      </AppText>
      <AppText>{subtitle}</AppText>
    </View>
  );
}

function StageIndicator({ index }: { index: number }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        paddingBottom: 36,
      }}
    >
      {Array.from({ length: 3 }, (_, i) => {
        const isActive = i <= index;

        return (
          <View
            key={i}
            style={{ flex: 1, flexDirection: "row", alignItems: "center" }}
          >
            {i !== 0 && (
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor:
                    i <= index ? Colors.primary : Colors.background,
                }}
              />
            )}

            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 100,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isActive ? Colors.primary : Colors.background,
              }}
            >
              <AppText
                size={16}
                variant="bold"
                color={isActive ? Colors.onPrimary : undefined}
              >
                {i + 1}
              </AppText>
            </View>

            {i !== 2 && (
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor:
                    i < index ? Colors.primary : Colors.background,
                }}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

function InfoCard({
  withIcon,
  body,
}: {
  withIcon?: React.ReactNode;
  body: string;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        borderRadius: 16,
        padding: 20,
        backgroundColor: Colors.background,
      }}
    >
      {withIcon && <View>{withIcon}</View>}
      <AppText size={14}>{body}</AppText>
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        paddingVertical: 10,
        borderRadius: 6,
        backgroundColor: active ? Colors.primary : "transparent",
        alignItems: "center",
      }}
    >
      <AppText
        variant="bold"
        color={active ? Colors.onPrimary : Colors.onSurface}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

function SelfiePreparationCard({ content }: { content: string }) {
  return (
    <View
      style={{
        padding: 16,
        backgroundColor: Colors.background,
        borderRadius: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
      }}
    >
      <View
        style={{
          backgroundColor: Colors.primary,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 100,
          height: 22,
          width: 22,
        }}
      >
        <AppText size={14} color={Colors.onPrimary}>
          ✓
        </AppText>
      </View>
      <AppText size={14} color={Colors.onSecondary}>
        {content}
      </AppText>
    </View>
  );
}

function ReviewInfoCard({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View
      style={{
        padding: 20,
        backgroundColor: Colors.background,
        borderRadius: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <AppText size={14}>{title}</AppText>
      <AppText size={14} color={Colors.onSecondary} variant="bold">
        {subtitle}
      </AppText>
    </View>
  );
}
