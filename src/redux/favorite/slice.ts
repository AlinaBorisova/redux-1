import { createSlice } from "@reduxjs/toolkit";
import { FavoriteContactsDto } from "src/types/dto/FavoriteContactsDto";

interface FavoriteState {
  favorite: FavoriteContactsDto;
}

export const initialState: FavoriteState = {
  favorite: [],
};

export const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {},
});