import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../utils/usetheme";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";

/* Shared diagonal shimmer */
function useDiagonalShimmer() {
  const shimmer = useSharedValue(-1);

  shimmer.value = withRepeat(
    withTiming(1, { duration: 1300 }),
    -1,
    false
  );

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(shimmer.value, [-1, 1], [-150, 150]),
      },
    ],
  }));

  return shimmerStyle;
}

/* Bar Component */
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
      {/* Diagonal shimmer slice */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: "60%",
            height: "200%",
            top: "-50%",
            left: "-50%",
            backgroundColor: theme.muted + "33",
            transform: [{ rotate: "45deg" }],
          },
          shimmerStyle,
        ]}
      />
    </View>
  );
}

/* DEFAULT EXPORT (Open Skeleton) */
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

/* CLOSED */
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
