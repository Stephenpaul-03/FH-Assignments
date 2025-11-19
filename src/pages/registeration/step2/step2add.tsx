import React from "react";
import { Step2AddProps } from "../utils/types";

import Step2AddCategory from "./add/Step2AddCategory";
import Step2AddSubcategory from "./add/Step2AddSubCategory";
import Step2AddIngredient from "./add/Step2AddIngredient";
import Step2AddAddon from "./add/Step2AddAddon";
import Step2AddItem from "./add/Step2AddItem";
import { Text } from "react-native";

export default function Step2Add(props: Step2AddProps) {
  const { entity } = props;

  switch (entity) {
    case "category":
      return <Step2AddCategory {...props} />;

    case "subcategory":
      return <Step2AddSubcategory {...props} />;

    case "ingredient":
      return <Step2AddIngredient {...props} />;

    case "addon":
      return <Step2AddAddon {...props} />;

    case "item":
      return <Step2AddItem {...props} />;

    default:
      return <Text>No entity selected</Text>;
  }
}
