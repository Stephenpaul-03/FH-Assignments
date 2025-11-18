import React, { ReactNode } from "react"
import {
  Modal as RNModal,
  StyleSheet,
  useColorScheme,
  TouchableWithoutFeedback,
  View,
} from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"

interface Props {
  visible: boolean
  onClose: () => void
  children: ReactNode
}

export default function Modal({ visible, onClose, children }: Props) {
  const scheme = useColorScheme()
  const isDark = scheme === "dark"

  const colors = {
    overlay: "rgba(0,0,0,0.45)",
    card: isDark ? "#0f1113" : "#ffffff",
  }

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View
        entering={FadeIn.duration(150)}
        exiting={FadeOut.duration(120)}
        style={[styles.overlay, { backgroundColor: colors.overlay }]}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.flexFill} />
        </TouchableWithoutFeedback>

        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(120)}
          style={[styles.modalBox, { backgroundColor: colors.card }]}
        >
          {children}
        </Animated.View>

        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.flexFill} />
        </TouchableWithoutFeedback>
      </Animated.View>
    </RNModal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 18,
  },
  modalBox: {
    borderRadius: 12,
    padding: 18,
    minWidth: "80%",
    alignSelf: "center",
  },
  flexFill: {
    flex: 1,
  },
})
