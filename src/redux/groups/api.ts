import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const groupsApi = createApi({
  reducerPath: 'groupsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://mocki.io/v1' }),
  endpoints: (builder) => ({
    getGroups: builder.query<GroupContactsDto[], void>({
      query: () => '/a4d6edce-6d35-476e-9c52-67fa782c9dd8',
    }),
  }),
});
