import React from "react";
import ItemSimple from "./menuItem";
import ItemCard from "./basketItem";

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  addons?: string;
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
