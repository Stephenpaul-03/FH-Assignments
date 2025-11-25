import React, { ReactNode } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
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
}

export default function Accordion({
  title,
  open,
  onPress,
  children,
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
        styles.container,
        {
          backgroundColor: theme.background,
          borderColor: theme.border,
        },
      ]}
    >
      <TouchableOpacity style={styles.header} onPress={onPress}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>

        <Animated.View style={chevronStyle}>
          <ChevronRight
            size={20}
            strokeWidth={2}
            color={open ? theme.accent : theme.muted}
          />
        </Animated.View>
      </TouchableOpacity>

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
  container: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  body: {
    marginTop: 8,
    paddingLeft: 20,
  },
});
