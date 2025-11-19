import axios from "axios";
import { AppDispatch } from "../../redux/store";
import { setCategories, clearCategories } from "../../redux/categoriesSlice";
import { setItems, clearItems } from "../../redux/itemsSlice";
import { showToast } from "../../components/toast";

export const API = "http://localhost:4000/api";

export const getMenuData = async (
  dispatch: AppDispatch
): Promise<{ ok: boolean }> => {
  try {
    const [catRes, itemRes] = await Promise.all([
      axios.get(`${API}/categories`),
      axios.get(`${API}/items`)
    ]);

    const cats = Array.isArray(catRes.data) ? catRes.data : catRes.data?.data;
    const its = Array.isArray(itemRes.data) ? itemRes.data : itemRes.data?.data;

    if (!Array.isArray(cats) || !Array.isArray(its)) {
      dispatch(clearCategories());
      dispatch(clearItems());

      showToast({
        type: "error",
        title: "Unexpected Server Response",
        message: "The backend returned invalid data"
      });

      return { ok: false };
    }

    dispatch(setCategories(cats));
    dispatch(setItems(its));

    return { ok: true };
  } catch (err) {
    dispatch(clearCategories());
    dispatch(clearItems());

    showToast({
      type: "error",
      title: "Server Unreachable",
      message: "Cannot connect to backend"
    });

    return { ok: false };
  }
};
