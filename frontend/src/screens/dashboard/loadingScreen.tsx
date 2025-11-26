import React from "react";
import { View, Text } from "react-native";
import SkeletonAccordion from "../../components/skeletonAccordion"; // adjust path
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
        <SkeletonAccordion />
        <SkeletonAccordion />
        <SkeletonAccordion />
      </View>
    );
  }

  if (isError) {
    return (
      <Text style={{ color: theme.text, paddingHorizontal: 20, marginTop: 10 }}>
        {errorMessage}
      </Text>
    );
  }

  return null;
}
