import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import { StyleSheet, ViewStyle, TextStyle, Appearance } from "react-native";

type ToastTheme = "dark" | "light";

export type ToastProps = {
  type?: "success" | "error" | "info";
  title: string;
  message?: string;
  theme?: ToastTheme;
};

function detectTheme(): ToastTheme {
  const scheme = Appearance.getColorScheme();
  return scheme === "dark" ? "dark" : "light";
}

function renderToast(Component: any, props: any) {
  const theme = (props.props?.theme ?? "light") as ToastTheme;
  const t = themedStyles[theme];

  const toastContainerStyle = [baseStyles.container, t.container];

  return (
    <Component
      {...props}
      style={toastContainerStyle}
      text1Style={t.text1}
      text2Style={t.text2}
    />
  );
}

export function showToast({
  type = "info",
  title,
  message,
  theme,
}: ToastProps) {
  Toast.show({
    type,
    text1: title,
    text2: message,
    props: {
      theme: theme ?? detectTheme(),
    },
  });
}


export const toastConfig = {
  success: (props: any) => renderToast(BaseToast, props),
  error: (props: any) => renderToast(ErrorToast, props),
  info: (props: any) => renderToast(BaseToast, props),
};

const themedStyles = {
  light: StyleSheet.create({
    container: {
      borderLeftColor: "#0b73ff",
      backgroundColor: "#ffffff",
    } as ViewStyle,

    text1: {
      color: "#000",
      fontWeight: "700",
      fontSize: 16,
    } as TextStyle,

    text2: {
      color: "#444",
      fontSize: 14,
    } as TextStyle,
  }),

  dark: StyleSheet.create({
    container: {
      borderLeftColor: "#5fb0ff",
      backgroundColor: "#1b1f22",
    } as ViewStyle,

    text1: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 16,
    } as TextStyle,

    text2: {
      color: "#ddd",
      fontSize: 14,
    } as TextStyle,
  }),
};

const baseStyles = StyleSheet.create({
  container: {
    borderLeftWidth: 6,
    paddingVertical: 6,
    borderRadius: 10,
  } as ViewStyle,
});