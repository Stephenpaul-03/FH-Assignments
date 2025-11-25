import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Modal from "./modal";
import { useTheme } from "../utils/usetheme";

interface Props {
  visible: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
}: Props) {
  const { theme } = useTheme();

  return (
    <Modal visible={visible} onClose={onCancel}>
      <View style={[styles.box, { backgroundColor: theme.card }]}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>

        <Text style={[styles.message, { color: theme.muted }]}>
          {message}
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            onPress={onCancel}
            style={[styles.btn, { backgroundColor: theme.border }]}
          >
            <Text style={[styles.btnText, { color: theme.text }]}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onConfirm}
            style={[styles.btn, { backgroundColor: theme.accent }]}
          >
            <Text style={[styles.btnText, { color: theme.background }]}>
              Clear
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 16,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  btnText: {
    fontSize: 15,
    fontWeight: "700",
  },
});
