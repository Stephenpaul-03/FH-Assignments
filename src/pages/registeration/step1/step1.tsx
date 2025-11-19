import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Button from "../../../components/button";
import Pill from "../../../components/pills";
import { Step1Props } from "../utils/types";
import { showToast } from "../../../components/toast";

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
  const [actionWidth, setActionWidth] = useState(0);
  const [entityWidth, setEntityWidth] = useState(0);

  const missing = validateStep1();
  const measureTextWidth = (text: string) => {
    return text.length * 10 + 30; // characters * px + padding
  };

  useEffect(() => {
    const longestAction = actions.reduce((a, b) =>
      a.length > b.length ? a : b
    );
    setActionWidth(measureTextWidth(longestAction.toUpperCase()));

    const longestEntity = entities.reduce((a, b) =>
      a.length > b.length ? a : b
    );
    setEntityWidth(measureTextWidth(longestEntity.toUpperCase()));
  }, []);

  return (
    <>
      <View style={styles.wrapper}>
        <View style={styles.column}>
          {actions.map((a) => (
            <Pill
              key={a}
              label={a.toUpperCase()}
              selected={action === a}
              onPress={() => setAction(a)}
              style={[styles.pill, { width: actionWidth }]}
              textStyle={[styles.pilltext]}
            />
          ))}
        </View>
        <View style={styles.column}>
          {entities.map((e) => (
            <Pill
              key={e}
              label={e.toUpperCase()}
              selected={entity === e}
              onPress={() => setEntity(e)}
              style={[styles.pill, { width: entityWidth }]}
              textStyle={[styles.pilltext]}
            />
          ))}
        </View>
      </View>
      <Button
        title="Next"
        onPress={() => {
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

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    width: "100%",
    height: 260,               
    marginTop: 20,
  },

  column: {
    flex: 1,
    justifyContent: "flex-start",   
    alignItems: "center",
  },

  pill: {
    marginBottom: 14,
  },

  pilltext:{
    textAlign:'center',
  }
});
