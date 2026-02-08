import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Trash2 } from 'lucide-react-native';

export default function SwipeableRow({ children, onSwipeAction }: any) {
  const { width } = useWindowDimensions();
  const maxSwipe = width * 0.25;
  const translateX = useSharedValue(0);

  const pan = Gesture.Pan()
    .activeOffsetX([-25, 25])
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

  const leftIconStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, maxSwipe * 0.4],
      [0, 1],
    );
    return { opacity };
  });

  const rightIconStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-maxSwipe * 0.4, 0],
      [1, 0],
    );
    return { opacity };
  });

  return (
    <View style={styles.container}>
      <View style={styles.backdrop}>
        <Animated.View style={[styles.trashWrapperLeft, leftIconStyle]}>
          <Trash2 size={26} color="#fff" />
        </Animated.View>
        <Animated.View style={[styles.trashWrapperRight, rightIconStyle]}>
          <Trash2 size={26} color="#fff" />
        </Animated.View>
      </View>
      <GestureDetector gesture={pan}>
        <Animated.View style={animatedStyle}>
          <View style={styles.card}>
            {children}
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginBottom: 10,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#ff3b30',
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  trashWrapperLeft: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  trashWrapperRight: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    overflow: 'hidden',
  },
});