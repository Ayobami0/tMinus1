import { BrandsProperty1FacebookSvg, BrandsProperty1GoogleSvg } from "@components/icons";
import { AppButton } from "@components/shared/app-button";

export function SocialAuthButton({ type }: { type: 'Facebook' | 'Google' }) {
  let icon;

  if (type === 'Facebook') {
    icon = BrandsProperty1FacebookSvg;
  } else {
    icon = BrandsProperty1GoogleSvg;
  }

  return (
    <AppButton variant="plain" style={{flex: 1}} icon={icon}>{type}</AppButton>
  );
}
