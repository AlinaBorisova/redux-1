import { groupsApi } from "./api";
import { groupsSlice } from "./slice";

export const groupsReducer = groupsSlice.reducer;
export const groupsMiddleware = groupsApi.middleware;
export const { useGetGroupsQuery } = groupsApi;