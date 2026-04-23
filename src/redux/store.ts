import { combineReducers } from "redux";
import { configureStore } from '@reduxjs/toolkit'
import { groupsReducer } from "./groupsReducer";
import { favoriteReducer } from "./favoriteReducer";
import { contactsApi } from "./contacts/api";
import { contactsSlice } from "./contacts/slice";
import { contactsMiddleware } from "./contacts";

const rootReducer = combineReducers({
  contacts: contactsSlice.reducer,
  [contactsApi.reducerPath]: contactsApi.reducer,
  groups: groupsReducer,
  favorite: favoriteReducer,
});

export const store = configureStore(
  {
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([
      contactsMiddleware,
    ]),
  }
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;