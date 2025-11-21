import axios from "axios";
import { AppDispatch } from "../redux/store";
import { setCategories, clearCategories } from "../redux/categoriesSlice";
import { setItems, clearItems } from "../redux/itemsSlice";
import { showToast } from "../components/toast";
import localCategories from "./placeholderCategories.json";
import localItems from "./placeholderItems.json";

export const API = "http://localhost:4000/api";

export const getMenuData = async (
  dispatch: AppDispatch
): Promise<{ ok: boolean }> => {
  try {
    const [catRes, itemRes] = await Promise.all([
      axios.get(`${API}/categories`, { timeout: 2000 }),
      axios.get(`${API}/items`, { timeout: 2000 }),
    ]);

    const categories = Array.isArray(catRes.data)
      ? catRes.data
      : catRes.data?.data;

    const items = Array.isArray(itemRes.data)
      ? itemRes.data
      : itemRes.data?.data;

    if (!Array.isArray(categories) || !Array.isArray(items)) {
      throw new Error("Invalid server response");
    }

    dispatch(setCategories(categories));
    dispatch(setItems(items));

    return { ok: true };
  } catch (err) {
    showToast({
      type: "error",
      title: "Offline Mode",
      message: "Server unreachable. Loading local menu...",
    });

    try {
      dispatch(setCategories(localCategories));
      dispatch(setItems(localItems));
      return { ok: true };
    } catch (jsonError) {
      dispatch(clearCategories());
      dispatch(clearItems());

      showToast({
        type: "error",
        title: "Load Failed",
        message: "Could not load local fallback data",
      });

      return { ok: false };
    }
  }
};
