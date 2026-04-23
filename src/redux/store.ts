import { combineReducers } from "redux";
import { configureStore } from '@reduxjs/toolkit'
import { favoriteReducer } from "./favoriteReducer";
import { contactsApi } from "./contacts/api";
import { contactsSlice } from "./contacts/slice";
import { contactsMiddleware } from "./contacts";
import { groupsApi } from "./groups/api";
import { groupsSlice } from "./groups/slice";
import { groupsMiddleware } from "./groups";

const rootReducer = combineReducers({
  contacts: contactsSlice.reducer,
  [contactsApi.reducerPath]: contactsApi.reducer,
  groups: groupsSlice.reducer,
  [groupsApi.reducerPath]: groupsApi.reducer,
  favorite: favoriteReducer,
});

export const store = configureStore(
  {
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([
      contactsMiddleware,
      groupsMiddleware,
    ]),
  }
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;