import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Button from '../../components/button';

type Props = {
  loading: boolean;
  serverDown: boolean;
  colors: any;
  onRetry: () => void;
};

export default function ServerStatus({ loading, serverDown, colors, onRetry }: Props) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={[styles.muted, { color: colors.muted, marginTop: 8 }]}>
          Loading…
        </Text>
      </View>
    );
  }

  if (serverDown) {
    return (
      <View style={styles.center}>
        <Text style={[styles.headerText, { color: colors.text }]}>
          Server offline
        </Text>

        <Text
          style={[
            styles.muted,
            { color: colors.muted, textAlign: 'center', marginTop: 6 },
          ]}
        >
          Start backend or reconnect device then retry.
        </Text>

        <Button
          title="Retry"
          onPress={onRetry}
          style={{ width: 160, marginTop: 12 }}
        />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  muted: { fontSize: 13 },
  headerText: { fontSize: 22, fontWeight: '700' },
});
