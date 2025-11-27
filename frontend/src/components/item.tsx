import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Switch,
  Pressable,
} from "react-native";
import { useTheme } from "../utils/usetheme";
import { Trash2 } from "lucide-react-native";

interface Props {
  name: string;
  code: string;
  value: string;
  status: "active" | "inactive" | "expired";
  onToggle?: (nextVal: boolean) => void;
  onPress?: () => void;
  onDelete?: () => void;
  style?: any;
}

export default function Item({
  name,
  code,
  value,
  status,
  onToggle,
  onPress,
  onDelete,
  style,
}: Props) {
  const { theme } = useTheme();

  const isActive = status === "active";
  const isInactive = status === "inactive";
  const isExpired = status === "expired";

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        style,
      ]}
    >
      {/* LEFT */}
      <View style={styles.left}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
          {name}
        </Text>

        <Text style={[styles.subText, { color: theme.muted }]}>
          Code: <Text style={{ color: theme.text }}>{code}</Text>
        </Text>

        <Text style={[styles.subText, { color: theme.muted }]}>
          Value: <Text style={{ color: theme.text }}>{value}</Text>
        </Text>

        {/* STATUS BADGE */}
        <View
          style={[
            styles.badge,
            isExpired
              ? { backgroundColor: "#f59e0b33", borderColor: "#f59e0b" }
              : isActive
              ? { backgroundColor: "#22c55e33", borderColor: "#22c55e" }
              : { backgroundColor: "#ef444433", borderColor: "#ef4444" },
          ]}
        >
          <Text
            style={{
              color: isExpired
                ? "#f59e0b"
                : isActive
                ? "#22c55e"
                : "#ef4444",
              fontSize: 11,
              fontWeight: "600",
            }}
          >
            {isExpired ? "Expired" : isActive ? "Active" : "Inactive"}
          </Text>
        </View>
      </View>

      {/* RIGHT */}
      <View style={styles.right}>
        {!isExpired && (
          <Switch
            value={isActive}
            onValueChange={() => onToggle?.(!isActive)}
            thumbColor={isActive ? theme.accent : theme.border}
            trackColor={{
              false: theme.border,
              true: theme.accent + "55",
            }}
          />
        )}

        {/* EXPIRED → delete centered */}
        {isExpired && (
          <Pressable onPress={onDelete} style={{ marginTop: 6 }}>
            <Trash2 color={theme.text} />
          </Pressable>
        )}

        {!isExpired && (
<Pressable
  onPress={onDelete}
  style={[
    styles.deleteBadge,
    { borderColor: theme.accent, backgroundColor: theme.accent + "22" },
  ]}
>
  <Trash2 size={14} color={theme.accent} />
  <Text
    style={{
      color: theme.accent,
      fontSize: 12,
      fontWeight: "600",
      marginLeft: 6,
    }}
  >
    Delete
  </Text>
</Pressable>

        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  left: {
    flex: 1,
    gap: 6,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
  },

  subText: {
    fontSize: 14,
    fontWeight: "500",
  },

  right: {
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "stretch",
    gap: 10,
    paddingLeft: 12,
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    marginTop: 4,
  },

  deleteBadge: {
  flexDirection: "row",
  alignItems: "center",
  alignSelf: "flex-start",
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 6,
  borderWidth: 1,
  marginTop: 6,
},

});
