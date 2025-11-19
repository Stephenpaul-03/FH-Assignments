import { useEffect, useState, useRef } from "react";
import { api } from "./crud";

// VALID KEYS
type CacheKey = "categories" | "subcategories" | "ingredients" | "addons" | "items";

export function useCrudEntityData(entity: string) {
  const cache = useRef<Record<CacheKey, any[]>>({
    categories: [],
    subcategories: [],
    ingredients: [],
    addons: [],
    items: [],
  });

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Record<CacheKey, any[]>>(cache.current);

  const fetchNeeded = async () => {
    if (loading) return;
    setLoading(true);

    const needMap: Record<string, CacheKey[]> = {
      category: ["categories"],
      subcategory: ["categories", "subcategories"],
      ingredient: ["ingredients"],
      addon: ["addons"],
      item: ["categories", "subcategories", "ingredients", "addons","items"],
    };

    const need: CacheKey[] = needMap[entity] || [];

    const loaders: Record<CacheKey, () => Promise<any[]>> = {
      categories: api.getCategories,
      subcategories: api.getSubcategories,
      ingredients: api.getIngredients,
      addons: api.getAddons,
      items: api.getItems,
    };

    for (const key of need) {
      if (cache.current[key].length === 0) {
        let fetched = await loaders[key]();

        // normalize shapes
        if (key === "ingredients" || key === "addons") {
          fetched = fetched.map((v: any) => ({ name: v }));
        }

        if (key === "subcategories") {
          fetched = fetched.flatMap((sc: any) =>
            sc.subcategories.map((name: string) => ({
              category: sc.category,
              name,
            }))
          );
        }

        cache.current[key] = fetched;
      }
    }

    setData({ ...cache.current });
    setLoading(false);
  };

  useEffect(() => {
    fetchNeeded();
  }, [entity]);

  return {
    categories: data.categories,
    subcategories: data.subcategories,
    ingredients: data.ingredients,
    addons: data.addons,
    items: data.items,
    loading,
  };
}
