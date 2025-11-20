import React, { useState } from "react";
import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function SwipeableRow({ children, onSwipeAction }: any) {
  const { width } = useWindowDimensions();
  const maxSwipe = width * 0.2;

  const translateX = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate(e => {
      const newX = Math.max(Math.min(e.translationX, maxSwipe), -maxSwipe);
      translateX.value = newX;
    })
    .onEnd(() => {
      const threshold = maxSwipe * 0.6;

      if (Math.abs(translateX.value) > threshold) {
        runOnJS(onSwipeAction)();
      }

      translateX.value = withTiming(0, { duration: 150 });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.backdrop} />

      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.card, animatedStyle]}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    marginBottom: 10,
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#ff3b30",
    borderRadius: 12,
  },

  card: {
    backgroundColor: "transparent",
    zIndex: 10,
    ...Platform.select({
      android: { elevation: 4 },
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
      },
    }),
  },
});
