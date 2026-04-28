import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ContactDto } from "src/types/dto/ContactDto";
import { FavoriteContactsDto } from "src/types/dto/FavoriteContactsDto";

export const favoriteApi = createApi({
  reducerPath: 'favoriteApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://mocki.io/v1' }),
  endpoints: (builder) => ({
    getFavorite: builder.query<FavoriteContactsDto, void>({
      query: () => '/76e6e932-7064-45b8-aa03-3a6e31a76829',
      transformResponse: (contacts: ContactDto[]) =>
        contacts.map((contact) => contact.id),
    }),
  }),
});