import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getApiStatus: builder.query({
      query: () => "/products?_limit=1",
      transformResponse: (response) => ({
        online: Array.isArray(response),
        checkedAt: Date.now(),
      }),
      providesTags: ["Products"],
    }),
  }),
});

export const { useGetApiStatusQuery } = productsApi;
