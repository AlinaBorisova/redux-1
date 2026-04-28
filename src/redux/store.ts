import { combineReducers } from "redux";
import { configureStore } from '@reduxjs/toolkit'
import { contactsApi } from "./contacts/api";
import { contactsSlice } from "./contacts/slice";
import { contactsMiddleware } from "./contacts";
import { groupsApi } from "./groups/api";
import { groupsSlice } from "./groups/slice";
import { groupsMiddleware } from "./groups";
import { favoriteApi } from "./favorite/api";
import { favoriteMiddleware } from "./favorite";
import { favoriteSlice } from "./favorite/slice";

const rootReducer = combineReducers({
  contacts: contactsSlice.reducer,
  [contactsApi.reducerPath]: contactsApi.reducer,
  groups: groupsSlice.reducer,
  [groupsApi.reducerPath]: groupsApi.reducer,
  favorite: favoriteSlice.reducer,
  [favoriteApi.reducerPath]: favoriteApi.reducer,
});

export const store = configureStore(
  {
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([
      contactsMiddleware,
      groupsMiddleware,
      favoriteMiddleware,
    ]),
  }
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;