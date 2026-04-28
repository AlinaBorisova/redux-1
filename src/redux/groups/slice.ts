import { createSlice } from "@reduxjs/toolkit";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

interface GroupsState {
  groups: GroupContactsDto[];
  loading: boolean;
  error: string | null;
}

const initialState: GroupsState = {
  groups: [],
  loading: false,
  error: null,
}
export const groupsSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {},
})