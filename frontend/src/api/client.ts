import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  Promotion,
  CreatePromotionInput,
  UpdatePromotionInput,
  ValidatePromoInput,
  UpdateStatusInput,
} from "../types/types";
const clean = (obj: any) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, v === undefined ? null : v])
  );

export const promotionsApi = createApi({
  reducerPath: "promotionsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api",
  }),

  tagTypes: ["Promotions"],

  endpoints: (builder) => ({
    getPromotions: builder.query<Promotion[], void>({
      query: () => "/promotions",
      transformResponse: (response: any) => {
        console.log("TRANSFORM RESPONSE:", response);
        return response.data;
      },
      providesTags: ["Promotions"],
    }),

    getPromotion: builder.query<Promotion, string>({
      query: (id) => `/promotions/${id}`,
      transformResponse: (response: any) => response.data,
      providesTags: (_r, _e, id) => [{ type: "Promotions", id }],
    }),

    createPromotion: builder.mutation({
      query: (body) => {
        const cleanBody = clean(body);
        console.log("SENDING →", cleanBody);
        return {
          url: "/promotions",
          method: "POST",
          body: cleanBody,
        };
      },
    }),

    updatePromotion: builder.mutation<
      Promotion,
      { id: string; data: UpdatePromotionInput }
    >({
      query: ({ id, data }) => ({
        url: `/promotions/${id}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response: any) => response.data,
      invalidatesTags: (_r, _e, { id }) => [
        "Promotions",
        { type: "Promotions", id },
      ],
    }),

    deletePromotion: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/promotions/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: any) => response,
      invalidatesTags: ["Promotions"],
    }),

    validatePromo: builder.mutation<any, ValidatePromoInput>({
      query: (body) => ({
        url: "/promotions/validate",
        method: "POST",
        body,
      }),
      transformResponse: (response: any) => response.data,
    }),

    updateStatus: builder.mutation<
      Promotion,
      { id: string; data: UpdateStatusInput }
    >({
      query: ({ id, data }) => ({
        url: `/promotions/${id}/status`,
        method: "PATCH",
        body: data,
      }),
      transformResponse: (response: any) => response.data,
      invalidatesTags: (_r, _e, { id }) => [
        "Promotions",
        { type: "Promotions", id },
      ],
    }),
  }),
});

export const {
  useGetPromotionsQuery,
  useGetPromotionQuery,
  useCreatePromotionMutation,
  useUpdatePromotionMutation,
  useDeletePromotionMutation,
  useValidatePromoMutation,
  useUpdateStatusMutation,
} = promotionsApi;
