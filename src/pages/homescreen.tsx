import React from "react";
import { View, StyleSheet } from "react-native";
import Button from "../components/button";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <Button
        title="Go to Forms"
        onPress={() => nav.navigate("Forms")}
        style={{ width: 220 }}
      />

      <Button
        title="Go to Items"
        onPress={() => nav.navigate("Items")}
        style={{ width: 220 }}
      />

      <Button
        title="Go to Stash"
        onPress={() => nav.navigate("Stash")}
        style={{ width: 220 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
});
