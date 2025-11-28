import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../utils/usetheme";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from "react-native-reanimated";

function useDiagonalShimmer() {
  const shimmer = useSharedValue(0);
  
  React.useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { 
        duration: 1500,
        easing: Easing.ease 
      }),
      -1,
      false
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(shimmer.value, [0, 1], [-300, 300]),
      },
    ],
  }));

  return shimmerStyle;
}

function SkeletonBar({ height, theme, style }: any) {
  const shimmerStyle = useDiagonalShimmer();

  return (
    <View
      style={[
        {
          height,
          backgroundColor: theme.card,
          borderRadius: 8,
          overflow: "hidden",
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            width: "40%",
            height: "300%",
            top: "-100%",
            left: "0%",
            backgroundColor: theme.muted,
            opacity: 0.5,
            transform: [{ rotate: "20deg" }],
          },
          shimmerStyle,
        ]}
      />
    </View>
  );
}

export default function SkeletonAccordion() {
  const { theme } = useTheme();

  return (
    <View style={[styles.box, { borderColor: theme.border }]}>
      <SkeletonBar height={36} theme={theme} style={{ marginBottom: 16 }} />
      <SkeletonBar height={44} theme={theme} style={{ marginBottom: 10 }} />
      <SkeletonBar height={44} theme={theme} style={{ marginBottom: 10 }} />
      <SkeletonBar height={44} theme={theme} />
    </View>
  );
}

export function SkeletonAccordionClosed() {
  const { theme } = useTheme();

  return (
    <View style={[styles.box, { borderColor: theme.border }]}>
      <SkeletonBar height={36} theme={theme} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
  },
});