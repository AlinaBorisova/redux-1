import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ContactsState {
  filters: {
    name: string;
    groupId: string;
  }
}

export const initialState: ContactsState = {
  filters: {
    name: '',
    groupId: ''
  }
};

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<{ name: string; groupId: string }>) => {
      state.filters = action.payload;
    },
  },
});