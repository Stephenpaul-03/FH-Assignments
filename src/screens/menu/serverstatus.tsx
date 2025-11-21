import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import Button from "../../components/button";
import { useTheme } from "../../utils/usetheme";

type Props = {
  loading: boolean;
  serverDown: boolean;
  onRetry: () => void;
};

export default function ServerStatus({ loading, serverDown, onRetry }: Props) {
  const { theme } = useTheme();

  if (!loading && !serverDown) return null;

  return (
    <View style={styles.container}>
      {loading && (
        <>
          <ActivityIndicator size="large" color={theme.accent} />
          <Text style={[styles.loadingText, { color: theme.muted }]}>
            Loading…
          </Text>
        </>
      )}

      {!loading && serverDown && (
        <>
          <Text style={[styles.title, { color: theme.text }]}>
            Server offline
          </Text>

          <Text style={[styles.description, { color: theme.muted }]}>
            Start backend or reconnect device, then retry.
          </Text>

          <Button title="Retry" onPress={onRetry} style={styles.button} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  loadingText: {
    marginTop: 8,
    fontSize: 14,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
  },

  description: {
    textAlign: "center",
    marginBottom: 12,
    fontSize: 13,
  },

  button: {
    width: 160,
  },
});