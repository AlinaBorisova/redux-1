import { contactsApi } from "./api";
import { contactsSlice } from "./slice";

export const contactsReducer = contactsSlice.reducer;
export const contactsMiddleware = contactsApi.middleware;
export const { setFilters } = contactsSlice.actions;
export const { useGetContactsQuery } = contactsApi;