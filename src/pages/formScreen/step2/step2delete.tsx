import React from "react";
import { Text } from "react-native";
import { Step2DeleteProps } from "../utils/types";

import Step2DeleteCategory from "./delete/Step2DeleteCategory";
import Step2DeleteSubcategory from "./delete/Step2DeleteSubcategory";
import Step2DeleteIngredient from "./delete/Step2DeleteIngredient";
import Step2DeleteAddon from "./delete/Step2DeleteAddon";
import Step2DeleteItem from "./delete/Step2DeleteItem";

export default function Step2Delete(props: Step2DeleteProps) {
  const { entity } = props;

  switch (entity) {
    case "category":
      return <Step2DeleteCategory {...props} />;

    case "subcategory":
      return <Step2DeleteSubcategory {...props} />;

    case "ingredient":
      return <Step2DeleteIngredient {...props} />;

    case "addon":
      return <Step2DeleteAddon {...props} />;

    case "item":
      return <Step2DeleteItem {...props} />;

    default:
      return <Text>No entity selected</Text>;
  }
}
