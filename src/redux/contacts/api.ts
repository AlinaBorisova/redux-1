import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ContactDto } from "src/types/dto/ContactDto";

export const contactsApi = createApi({
  reducerPath: 'contactsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://mocki.io/v1' }),
  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      query: () => '/76e6e932-7064-45b8-aa03-3a6e31a76829',

    }),
  }),
});
