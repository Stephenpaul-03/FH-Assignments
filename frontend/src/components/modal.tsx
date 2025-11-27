import React, { ReactNode, useEffect } from "react";
import {
  Modal as RNModal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  StatusBar,
  Platform,
  StyleProp,
  ViewStyle,
} from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useTheme } from "../utils/usetheme";
import { BlurView } from '@react-native-community/blur';


interface Props {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  boxStyle?: StyleProp<ViewStyle>;
}

export default function Modal({ visible, onClose, children, boxStyle }: Props) {
  const { theme, isDark } = useTheme();


  const isTextLight = (() => {
    const hex = theme.text.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance > 160;
  })();

  useEffect(() => {
    if (visible) {
      StatusBar.setBackgroundColor("rgba(0,0,0,0.45)", true);
      StatusBar.setBarStyle("light-content", true);
      if (Platform.OS === "android" && Platform.Version >= 27) {
        StatusBar.setTranslucent(true);
      }
    } else {
      StatusBar.setBackgroundColor(theme.background, true);
      StatusBar.setBarStyle(isTextLight ? "light-content" : "dark-content", true);
    }
  }, [visible, theme.background, isTextLight]);

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Animated.View
        entering={FadeIn.duration(500)}
        exiting={FadeOut.duration(400)}
        style={styles.overlay}
      >
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType={isDark ? 'dark' : 'light'}
          blurAmount={1}
          reducedTransparencyFallbackColor={
            isDark ? '#00000099' : '#ffffff99'
          }
        />
        <View style={styles.dimLayer} />
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.flexFill} />
        </TouchableWithoutFeedback>
        <Animated.View
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(200)}
          style={[
            styles.modalBox,
            { backgroundColor: theme.background, borderColor: theme.border },
            boxStyle,
          ]}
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
  dimLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  modalBox: {
    borderRadius: 12,
    padding: 18,
    minWidth: "80%",
    borderWidth: 1,
    alignSelf: "center",
  },
  flexFill: {
    flex: 1,
  },
});
