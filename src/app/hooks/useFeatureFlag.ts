import { useSearchParams } from "next/navigation";

export const useFeatureFlag = (flagName: string): boolean => {
  const searchParams = useSearchParams();

  // Check route param first: ?forceFeature=featureUiUpgrade:true
  const forceFeature = searchParams.get("forceFeature");
  if (forceFeature) {
    const [paramFlag, paramValue] = forceFeature.split(":");
    if (paramFlag === flagName && paramValue === "true") {
      return true;
    }
    if (paramFlag === flagName && paramValue === "false") {
      return false;
    }
  }

  // Check environment variable
  const envValue = process.env.NEXT_PUBLIC_FEATURE_UI_UPGRADE;
  if (flagName === "featureUiUpgrade") {
    return envValue === "true";
  }

  // Default to false
  return false;
};
