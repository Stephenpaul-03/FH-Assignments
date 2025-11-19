const BASE = "http://localhost:4000/api";

async function request(url: string, options?: RequestInit) {
  const res = await fetch(url, options);
  const json = await res.json();
  return json.data ?? json;
}

export const api = {
  // LIST
  getCategories: () => request(`${BASE}/categories`),
  getSubcategories: () => request(`${BASE}/subcategories`),
  getIngredients: () => request(`${BASE}/ingredients`),
  getAddons: () => request(`${BASE}/addons`),
  getItems: () => request(`${BASE}/items`),

  // ADD
  addCategory: (name: any) =>
    request(`${BASE}/categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),

  addSubcategory: (category: any, name: any) =>
    request(`${BASE}/subcategories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, name }),
    }),

  addIngredient: (name: any) =>
    request(`${BASE}/ingredients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),

  addAddon: (name: any) =>
    request(`${BASE}/addons`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),

  addItem: (payload: any) =>
    request(`${BASE}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  // UPDATE
  updateCategory: (oldName: any, newName: any) =>
    request(`${BASE}/categories`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ oldName, newName }),
    }),

  updateSubcategory: (category: any, oldName: any, newName: any) =>
    request(`${BASE}/subcategories`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, oldName, newName }),
    }),

  updateIngredient: (oldName: any, newName: any) =>
    request(`${BASE}/ingredients`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ oldName, newName }),
    }),

  updateAddon: (oldName: any, newName: any) =>
    request(`${BASE}/addons`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ oldName, newName }),
    }),

  // DELETE
  deleteCategory: (name: any) =>
    request(`${BASE}/categories/${name}`, { method: "DELETE" }),

  deleteSubcategory: (category: any, name: any) =>
    request(`${BASE}/subcategories/${category}/${name}`, { method: "DELETE" }),

  deleteIngredient: (name: any) =>
    request(`${BASE}/ingredients/${name}`, { method: "DELETE" }),

  deleteAddon: (name: any) =>
    request(`${BASE}/addons/${name}`, { method: "DELETE" }),

  deleteItem: (id: any) =>
    request(`${BASE}/items/${id}`, { method: "DELETE" }),
};
