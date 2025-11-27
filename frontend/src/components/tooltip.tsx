import React from "react";
import { View, Text } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useTheme } from "../utils/usetheme";

export default function Tooltip({ message }: { message: string }) {
  const { theme } = useTheme();

  return (
    <Animated.View
      entering={FadeIn.duration(180)}
      exiting={FadeOut.duration(180)}
      style={{
        position: "absolute",
        top: -28,
        left: 4,
        backgroundColor: theme.accent,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        zIndex: 99,
      }}
    >
      <Text style={{ color: theme.buttonText, fontSize: 12 }}>{message}</Text>

      {/* Arrow */}
      <View
        style={{
          position: "absolute",
          bottom: -6,
          left: 10,
          width: 0,
          height: 0,
          borderLeftWidth: 5,
          borderRightWidth: 5,
          borderTopWidth: 6,
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderTopColor: theme.accent,
        }}
      />
    </Animated.View>
  );
}
