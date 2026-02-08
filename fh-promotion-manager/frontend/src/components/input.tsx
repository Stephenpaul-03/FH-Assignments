import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useTheme } from "../utils/usetheme";
import Tooltip from "./tooltip";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from "react-native-reanimated";
import { FormKeys } from "../utils/zodSchema";

type Props = {
  label: string;
  value: any;
  error?: string;
  field: string | FormKeys
  onChange: (field: string | FormKeys, value: any) => void
  keyboardType?: any;
}

export default function InputField({
  label,
  value,
  field,
  error,
  onChange,
  keyboardType,
}: Props) {
  const { theme } = useTheme();
  const hasError = !!error;
  const [focused, setFocused] = useState(false);
  const float = useSharedValue(value ? 1 : 0);
  useEffect(() => {
    float.value = withTiming(value ? 1 : 0, { duration: 180 });
  }, [value]);

  const labelStyle = useAnimatedStyle(() => {
    const translateY = interpolate(float.value, [0, 1], [1, -22]);
    const scale = interpolate(float.value, [0, 1], [1, 0.75]);
    const opacity = interpolate(float.value, [0, 1], [0.5, 1]);

    
    return {
      transform: [{ translateY }, { scale }],
      opacity,
    };
  });

  return (
    <View>
      <View style={{ position: "relative" }}>
        {hasError && <Tooltip message={error} />}
        <Animated.Text
          style={[
            styles.label,
            labelStyle,
            {
              color: theme.muted,
              backgroundColor: theme.background,
              zIndex: 10,
            },
          ]}
        >
          {label}
        </Animated.Text>

        <TextInput
          value={value}
          onChangeText={(t) => {
            onChange(field, t);
            float.value = withTiming(t ? 1 : 0, { duration: 180 });
          }}
          onFocus={() => {
            setFocused(true);
            float.value = withTiming(1, { duration: 180 });
          }}
          onBlur={() => {
            setFocused(false);
            float.value = withTiming(value ? 1 : 0, { duration: 180 });
          }}
          keyboardType={keyboardType}
          placeholder=""
          style={[
            styles.input,
            {
              borderColor: hasError ? theme.accent : theme.border,
              color: theme.text,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    position: "absolute",
    left: 12,
    top: 12,
    paddingHorizontal: 4,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    fontSize: 15,
  },
});
