import React from "react";
import { View, Text } from "react-native";
import Button from "../../components/button";
import Pill from "../../components/pills";
import { Step1Props } from "./types";
import { showToast } from "../../components/toast";

export default function Step1({
  s,
  scheme,
  action,
  setAction,
  entity,
  setEntity,
  validateStep1,
  setStep,
}: Step1Props) {
  const theme = scheme === "dark" ? "dark" : "light";

  const actions = ["add", "update", "delete"];
  const entities = ["item", "category", "subcategory", "ingredient", "addon"];

  return (
    <>
      <Text style={s.title}>Choose what you want to do</Text>

      <View style={s.pillGroup}>
        {actions.map((a) => (
          <Pill
            key={a}
            label={a.toUpperCase()}
            selected={action === a}
            onPress={() => setAction(a)}
          />
        ))}
      </View>

      <Text style={s.sectionTitleWithTopMargin}>Choose type</Text>

      <View style={s.pillGroup}>
        {entities.map((e) => (
          <Pill
            key={e}
            label={e.toUpperCase()}
            selected={entity === e}
            onPress={() => setEntity(e)}
          />
        ))}
      </View>

      <Button
        title="Next"
        onPress={() => {
          const missing = validateStep1();
          if (missing.length > 0) {
            showToast({
              type: "error",
              title: "Missing",
              message: missing.join(", "),
              theme,
            });
            return;
          }

          setStep(2);
        }}
      />
    </>
  );
}
