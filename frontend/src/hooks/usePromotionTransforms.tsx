import { Promotion } from "../types/types";
import {
  searchPromotions,
  filterPromotions,
  sortPromotions,
  paginate,
  SortOption,
} from "../screens/dashboard/utils";
import { useMemo } from "react";

interface PromotionTransformArgs {
  promotions: Promotion[] | undefined;
  searchQuery: string;
  filter: { type: string | null };
  sortOption: SortOption;
  sortDirection: "asc" | "desc" | null;
  pageSize: number;
  pageActive: number;
  pageInactive: number;
  pageExpired: number;
}

export function usePromotionTransforms({
  promotions,
  searchQuery,
  filter,
  sortOption,
  sortDirection,
  pageSize,
  pageActive,
  pageInactive,
  pageExpired,
}: PromotionTransformArgs) {
  return useMemo(() => {
    const visible = (promotions ?? []).filter(p => !p.deleted_at);

    const searched = searchPromotions(visible, searchQuery);
    const filtered = filterPromotions(searched, filter);
    const sorted = sortPromotions(filtered, sortOption, sortDirection);

    const activePromos = sorted.filter(p => p.status === "active");
    const inactivePromos = sorted.filter(p => p.status === "inactive");
    const expiredPromos = sorted.filter(p => p.status === "expired");

    return {
      activePromos,
      inactivePromos,
      expiredPromos,
      activePageData: paginate(activePromos, pageActive, pageSize),
      inactivePageData: paginate(inactivePromos, pageInactive, pageSize),
      expiredPageData: paginate(expiredPromos, pageExpired, pageSize),
    };
  }, [
    promotions,
    searchQuery,
    filter,
    sortOption,
    sortDirection,
    pageSize,
    pageActive,
    pageInactive,
    pageExpired,
  ]);
}
