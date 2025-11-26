import { Promotion } from "../../types/types";

export type SortOption = "title" | "value" | "start" | "end" | null;

/*-----------------------------------------------------------------------
  SEARCH
 -----------------------------------------------------------------------*/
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

/*-----------------------------------------------------------------------
  FILTER
 -----------------------------------------------------------------------*/
export function filterPromotions(
  promotions: Promotion[],
  filter: { type?: string | null }
) {
  return promotions.filter((p) => {
    if (filter.type && p.type !== filter.type) return false;
    return true;
  });
}

/*-----------------------------------------------------------------------
  SORT
 -----------------------------------------------------------------------*/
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

/*-----------------------------------------------------------------------
  PAGINATION
 -----------------------------------------------------------------------*/
export function paginate<T>(items: T[], page: number, pageSize: number) {
  const start = page * pageSize;
  const end = start + pageSize;
  return items.slice(start, end);
}
