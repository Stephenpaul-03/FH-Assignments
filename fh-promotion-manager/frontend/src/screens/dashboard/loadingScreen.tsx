import React from "react";
import { View, Text } from "react-native";
import SkeletonAccordion, {
  SkeletonAccordionClosed,
} from "../../components/skeletonAccordion"; 
import { useTheme } from "../../utils/usetheme";

interface LoadingScreenProps {
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
}

export default function LoadingScreen({
  isLoading,
  isError,
  errorMessage = "Could not load promotions.",
}: LoadingScreenProps) {
  const { theme } = useTheme();

  if (isLoading) {
    return (
      <View style={{ paddingHorizontal: 20 }}>
        {/* First = OPEN */}
        <SkeletonAccordion />
        <SkeletonAccordion />
        <SkeletonAccordionClosed />
        <SkeletonAccordionClosed />
      </View>
    );
  }

  if (isError) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
      }}
    >
      <Text style={{ color: theme.text, textAlign: "center" }}>
        {errorMessage}
      </Text>
    </View>
  );
}

  return null;
}
