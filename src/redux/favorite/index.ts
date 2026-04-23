import { favoriteApi } from "./api";
import { favoriteSlice } from "./slice";

export const favoriteReducer = favoriteSlice.reducer;
export const favoriteMiddleware = favoriteApi.middleware;
export const { useGetFavoriteQuery } = favoriteApi;