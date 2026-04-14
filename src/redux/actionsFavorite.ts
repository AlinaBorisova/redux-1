import { RootState } from "./store";
import { ThunkAction } from "redux-thunk";
import { ContactDto } from "src/types/dto/ContactDto";
import { FavoriteContactsDto } from "src/types/dto/FavoriteContactsDto";

export const FAVORITE_FETCH_START = 'FAVORITE_FETCH_START' as const;
export const FAVORITE_FETCH_SUCCESS = 'FAVORITE_FETCH_SUCCESS' as const;
export const FAVORITE_FETCH_ERROR = 'FAVORITE_FETCH_ERROR' as const;

interface FavoriteFetchStartAction {
  type: typeof FAVORITE_FETCH_START;
};

interface FavoriteFetchSuccessAction {
  type: typeof FAVORITE_FETCH_SUCCESS;
  payload: {
    favorite: FavoriteContactsDto;
  };
};

interface FavoriteFetchErrorAction {
  type: typeof FAVORITE_FETCH_ERROR;
  payload: {
    error: string;
  };
};
export const favoriteFetchStartActionCreator = () => ({
  type: FAVORITE_FETCH_START,
});

export const favoriteFetchSuccessActionCreator = (favorite: FavoriteContactsDto) => ({
  type: FAVORITE_FETCH_SUCCESS,
  payload: {
    favorite,
  }
});

export const favoriteFetchErrorActionCreator = (error: string) => ({
  type: FAVORITE_FETCH_ERROR,
  payload: {
    error,
  }
});

export const fetchFavorite = (): ThunkAction<void, RootState, unknown, FavoriteAction> => {
  return async (dispatch) => {
    dispatch(favoriteFetchStartActionCreator());

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response = await fetch('/__data__/contacts.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch favorite contacts');
      }
      const contacts = (await response.json()) as ContactDto[];
      const favoriteIds: FavoriteContactsDto = contacts.map(({ id }) => id);
      
      dispatch(favoriteFetchSuccessActionCreator(favoriteIds));
      
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
      dispatch(favoriteFetchErrorActionCreator('Error fetching contacts'));
    }
  };
};

export type FavoriteAction = 
  FavoriteFetchStartAction 
| FavoriteFetchSuccessAction
| FavoriteFetchErrorAction;