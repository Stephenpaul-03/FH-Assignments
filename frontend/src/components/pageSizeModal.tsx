import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import Modal from "./modal";
import { useTheme } from "../utils/usetheme";

interface PageSizeModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (size: number) => void;
  selectedSize?: number | null;
  options?: number[];
}

export default function PageSizeModal({
  visible,
  onClose,
  onSelect,
  selectedSize = 3,
  options = [3, 5, 10, 20, 50],
}: PageSizeModalProps) {
  const { theme } = useTheme();

  const findIndex = (v: number | null) =>
    v == null ? 0 : Math.max(0, options.indexOf(v));

  const [index, setIndex] = useState(findIndex(selectedSize));

  useEffect(() => {
    if (visible) {
      setIndex(findIndex(selectedSize));
    }
  }, [visible]);

  const currentValue = options[index];

  const handleSlidingComplete = (value: number) => {
    const snapped = Math.round(value);
    setIndex(snapped);
  };

  const apply = () => {
    onSelect(options[index]);
    onClose();
  };

  const clear = () => {
    setIndex(0);
    onSelect(options[0]);
    onClose();
  };

  return (
    <Modal visible={visible} onClose={onClose} boxStyle={{ padding: 10 }}>
      <View style={{ padding: 10 }}>

        {/* HEADER */}
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: "700", marginBottom: 18 }}>
          Items Per Page
        </Text>

        {/* CURRENT VALUE ABOVE THUMB */}
        <View style={{ alignItems: "center", marginBottom: 10 }}>
          <Text style={{ color: theme.accent, fontSize: 20, fontWeight: "700" }}>
            {currentValue}
          </Text>
        </View>

        {/* SLIDER */}
        <Slider
          style={{ width: "100%", height: 40 }}
          minimumValue={0}
          maximumValue={options.length - 1}
          step={1}
          value={index}
          onValueChange={(v) => setIndex(v)}
          onSlidingComplete={handleSlidingComplete}
          minimumTrackTintColor={theme.accent}
          maximumTrackTintColor={theme.border}
          thumbTintColor={theme.accent}
        />

        {/* LABELS BELOW SLIDER */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 6,
            paddingHorizontal: 4,
          }}
        >
          {options.map((v) => (
            <Text key={v} style={{ color: theme.text, fontSize: 14 }}>
              {v}
            </Text>
          ))}
        </View>

        {/* ACTION ROW */}
        <View
          style={{
            marginTop: 28,
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 4,
          }}
        >
          {/* CLEAR */}
          <TouchableOpacity onPress={clear} style={{
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: theme.accent,
            }}>
            <Text style={{ color: theme.background, fontSize: 15 }}>Clear</Text>
          </TouchableOpacity>

          {/* APPLY */}
          <TouchableOpacity
            onPress={apply}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: theme.accent,
            }}
          >
            <Text style={{ color: theme.background, fontWeight: "700" }}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
