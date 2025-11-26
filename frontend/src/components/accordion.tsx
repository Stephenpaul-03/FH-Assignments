import React, { ReactNode } from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import Animated, {
  Layout,
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../utils/usetheme";
import { ChevronRight } from "lucide-react-native";

interface AccordionProps {
  title: string;
  open: boolean;
  onPress: () => void;
  children?: ReactNode;
  count?: number; // NEW
}

export default function Accordion({
  title,
  open,
  onPress,
  children,
  count,
}: AccordionProps) {
  const { theme } = useTheme();

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: withTiming(open ? "90deg" : "0deg", { duration: 200 }),
      },
    ],
  }));

  return (
    <Animated.View
      layout={Layout.springify()}
      style={[
        styles.card,
        { backgroundColor: theme.card },
      ]}
    >
      {/* HEADER */}
      <TouchableOpacity style={styles.header} onPress={onPress}>
        <View style={styles.left}>
          <Text style={[styles.title, { color: theme.text }]}>
            {title}
          </Text>

          {count !== undefined && (
            <Text style={[styles.count, { color: theme.muted }]}>
              ({count})
            </Text>
          )}
        </View>

        <Animated.View style={chevronStyle}>
          <ChevronRight
            size={22}
            strokeWidth={2}
            color={open ? theme.accent : theme.muted}
          />
        </Animated.View>
      </TouchableOpacity>

      {/* BODY */}
      {open && (
        <Animated.View
          layout={Layout.springify()}
          entering={FadeIn.duration(120)}
          exiting={FadeOut.duration(120)}
          style={styles.body}
        >
          {children}
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  count: {
    fontSize: 16,
    fontWeight: "600",
  },

  body: {
    marginTop: 14,
    paddingLeft: 6,
  },
});
