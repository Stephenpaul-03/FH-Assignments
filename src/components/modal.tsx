import React, { ReactNode } from "react";
import {
  Modal as RNModal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { useTheme } from "../utils/usetheme";

interface Props {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ visible, onClose, children }: Props) {
  const { theme } = useTheme();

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
        style={[styles.overlay, { backgroundColor: "rgba(0,0,0,0.45)" }]}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.flexFill} />
        </TouchableWithoutFeedback>
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(120)}
          style={[styles.modalBox, { backgroundColor: theme.background }]}
        >
          {children}
        </Animated.View>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.flexFill} />
        </TouchableWithoutFeedback>
      </Animated.View>
    </RNModal>
  );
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
});
