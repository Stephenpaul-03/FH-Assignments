export type PromoStatus = 'active' | 'inactive' | 'expired';
export type PromoType = 'percentage' | 'fixed' | 'item';

export interface Promotion {
  id: string;
  code?: string | null
  title: string;
  description?: string | null;
  type: PromoType;
  value: string;
  start_datetime: string;
  end_datetime: string;
  status: PromoStatus;
  usage_limit?: number | null;
  usage_count?: number;
  min_order_value?: number | null;
  createdAt: string;
  updatedAt: string;
  deleted_at: string;
}

export interface CreatePromotionInput {
  code?: string;
  title: string;
  description?: string | null;
  type: PromoType;
  value: string;
  start_datetime: string;
  end_datetime: string;
  status?: PromoStatus;
  usage_limit?: number | null;
  usage_count?: number;
  min_order_value?: number | null;
}

export interface UpdatePromotionInput {
  code?: string;
  title?: string;
  description?: string | null;
  type?: PromoType;
  value?: string;
  start_datetime?: string;
  end_datetime?: string;
  status?: PromoStatus;
  usage_limit?: number | null;
  usage_count?: number;
  min_order_value?: number | null;
}

export interface ValidatePromoInput {
  code: string;
}

export interface UpdateStatusInput {
  status: PromoStatus;
}
