import React from "react";
import ItemSimple from "./itemSimple";
import ItemCard from "./itemCard";

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  onPress: () => void;

  quantity?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;

  style?: any;
}

export default function Item(props: Props) {
  const showQtyControls = props.quantity !== undefined;

  if (!showQtyControls) return <ItemSimple {...props} />;
  return <ItemCard {...props} />;
}
