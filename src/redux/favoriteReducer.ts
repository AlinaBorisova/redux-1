import { FavoriteContactsDto } from "src/types/dto/FavoriteContactsDto";
import { FavoriteAction, FAVORITE_FETCH_ERROR, FAVORITE_FETCH_START, FAVORITE_FETCH_SUCCESS } from "./actionsFavorite";

interface FavoriteState {
  favorite: FavoriteContactsDto;
  loading: boolean;
  error: string | null;
}

export const initialState: FavoriteState = {
  favorite: [],
  loading: false,
  error: null,
};

export const favoriteReducer = (state = initialState, action: FavoriteAction) => {
  switch (action.type) {
    case FAVORITE_FETCH_START:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FAVORITE_FETCH_SUCCESS:
      return {
        ...state,
        favorite: action.payload.favorite,
        loading: false,
        error: null,
      };
    case FAVORITE_FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };
    default:
      return state;
  }
};