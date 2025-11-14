import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../constants";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: "include",
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  
  // Handle non-JSON responses (like HTML error pages)
  if (result.error && result.error.data) {
    try {
      // Try to parse as JSON if it's a string
      if (typeof result.error.data === 'string') {
        const parsed = JSON.parse(result.error.data);
        result.error.data = parsed;
      }
    } catch (e) {
      // If parsing fails, it's likely HTML or plain text
      if (typeof result.error.data === 'string' && result.error.data.trim().startsWith('<!DOCTYPE')) {
        result.error.data = { message: 'Server error: Invalid response format' };
      } else if (typeof result.error.data === 'string') {
        result.error.data = { message: result.error.data };
      }
    }
  }
  
  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Product", "Order", "User", "Category"],
  endpoints: () => ({}),
});
