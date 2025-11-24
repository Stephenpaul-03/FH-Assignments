import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import { useTheme } from "../utils/usetheme";
import React from "react";

const accentColors = {
  success: "#22c55e",
  error: "#ef4444",
  info: "#14b8a6",
};

export function showToast({
  type = "info",
  title,
  message,
}: {
  type?: "success" | "error" | "info";
  title: string;
  message?: string;
}) {
  Toast.show({
    type,
    text1: title,
    text2: message,
  });
}

function ThemedToastRenderer({ Component, props }: any) {
  const { theme } = useTheme();

  const accent =
    accentColors[props.type as keyof typeof accentColors] ??
    accentColors.info;

  return (
    <Component
      {...props}
      style={{
        backgroundColor: theme.card,
        borderLeftColor: accent,
        borderLeftWidth: 6,
        paddingVertical: 6,
        borderRadius: 10,
      }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: theme.text,
      }}
      text2Style={{
        fontSize: 14,
        color: theme.muted,
      }}
    />
  );
}

export const toastConfig = {
  success: (props: any) => (
    <ThemedToastRenderer Component={BaseToast} props={props} />
  ),
  error: (props: any) => (
    <ThemedToastRenderer Component={ErrorToast} props={props} />
  ),
  info: (props: any) => (
    <ThemedToastRenderer Component={BaseToast} props={props} />
  ),
};
