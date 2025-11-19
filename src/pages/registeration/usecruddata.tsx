import { useEffect, useState } from "react";
import { api } from "./crud";

export function useCrudData() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [addons, setAddons] = useState([]);
  const [items, setItems] = useState([]);

  const refreshAll = async () => {
    const [
      c,
      sc,
      ing,
      ad,
      it
    ] = await Promise.all([
      api.getCategories(),
      api.getSubcategories(),
      api.getIngredients(),
      api.getAddons(),
      api.getItems(),
    ]);

    setCategories(c);
    setSubcategories(sc);
    setIngredients(ing);
    setAddons(ad);
    setItems(it);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  return {
    categories,
    subcategories,
    ingredients,
    addons,
    items,
    refreshAll,
  };
}
