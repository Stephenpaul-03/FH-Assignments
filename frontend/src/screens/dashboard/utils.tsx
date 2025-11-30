import { Promotion } from "../../types/types";

export type SortOption = "title" | "value" | "start" | "end" | null;

export function searchPromotions(promotions: Promotion[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return promotions;

  return promotions.filter((p) => {
    const title = (p.title || "").toLowerCase();
    const code = (p.code || "").toLowerCase();
    const value = String(p.value || "").toLowerCase();

    return title.includes(q) || code.includes(q) || value.includes(q);
  });
}

export function filterPromotions(
  promotions: Promotion[],
  filter: { category?: string | null; type?: string | null }
) {
  const targetCategory = filter.category?.toLowerCase() || null;
  const targetType = filter.type?.toLowerCase() || null;

  return promotions.filter((p) => {
    const promoCategory = p.code ? "coupon" : "discount";
    if (targetCategory && promoCategory !== targetCategory) {
      return false;
    }
    if (targetType && p.type.toLowerCase() !== targetType) {
      return false;
    }
    return true;
  });
}


export function sortPromotions(
  promotions: Promotion[],
  sortOption: SortOption,
  direction: "asc" | "desc" | null
) {
  if (!sortOption) return promotions;

  const list = [...promotions];

  switch (sortOption) {
    case "title":
      list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
      break;

    case "value":
      list.sort((a, b) => Number(a.value) - Number(b.value));
      break;

    case "start":
      list.sort(
        (a, b) =>
          new Date(a.start_datetime).getTime() -
          new Date(b.start_datetime).getTime()
      );
      break;

    case "end":
      list.sort(
        (a, b) =>
          new Date(a.end_datetime).getTime() -
          new Date(b.end_datetime).getTime()
      );
      break;
  }

  if (direction === "desc") list.reverse();

  return list;
}

export function paginate<T>(items: T[], page: number, pageSize: number) {
  const start = page * pageSize;
  const end = start + pageSize;
  return items.slice(start, end);
}
