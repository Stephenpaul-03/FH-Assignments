import React, { ReactNode } from "react"
import { TouchableOpacity, Text, StyleSheet, useColorScheme } from "react-native"
import Animated, {
  Layout,
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated"

interface Props {
  title: string
  open: boolean
  onPress: () => void
  children?: ReactNode
}

export default function SubAccordion({ title, open, onPress, children }: Props) {
  const scheme = useColorScheme()
  const isDark = scheme === "dark"

  const colors = {
    card: "transparent",
    text: isDark ? "#e9eef8" : "#1c1d1f",
    muted: isDark ? "#9aa4b2" : "#6b7280",
  }

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: withTiming(open ? "90deg" : "0deg", { duration: 150 }),
      },
    ],
  }))

  return (
    <Animated.View layout={Layout.springify()} style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={onPress}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

        <Animated.Text style={[styles.chevron, chevronStyle, { color: colors.muted }]}>
          ▶
        </Animated.Text>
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
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 6,
    paddingRight: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  chevron: {
    fontSize: 16,
  },
  body: {
    paddingLeft: 12,
    paddingTop: 4,
  },
})
