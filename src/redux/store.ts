import { combineReducers } from "redux";
import { configureStore } from '@reduxjs/toolkit'
import { contactsReducer } from "./contactsReducer";
import { groupsReducer } from "./groupsReducer";
import { favoriteReducer } from "./favoriteReducer";

const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
  favorite: favoriteReducer,
});

export const store = configureStore(
  {
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([]),
  }
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;