import React, { ReactNode } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import Animated, {
  Layout,
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { ChevronRight } from "lucide-react-native";
import { useTheme } from "../utils/usetheme";

interface Props {
  title: string;
  open: boolean;
  onPress: () => void;
  children?: ReactNode;
}

export default function SubAccordion({ title, open, onPress, children }: Props) {
  const { theme } = useTheme();

  const animatedChevron = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: withTiming(open ? "90deg" : "0deg", { duration: 150 }),
      },
    ],
  }));

  return (
    <Animated.View layout={Layout.springify()} style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={onPress}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>

        <Animated.View style={animatedChevron}>
          <ChevronRight
            size={18}
            color={open ? theme.accent : theme.muted}
            strokeWidth={2}
          />
        </Animated.View>
      </TouchableOpacity>

      {open && (
        <Animated.View
          entering={FadeIn.duration(120)}
          exiting={FadeOut.duration(120)}
          layout={Layout.springify()}
          style={styles.body}
        >
          {children}
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    paddingRight: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  body: {
    paddingLeft: 12,
    paddingTop: 4,
  },
});
