import { combineReducers, createStore } from "redux";
import { contactsReducer } from "./contactsReducer";
import { applyMiddleware } from "redux";
import { thunk } from 'redux-thunk';

const rootReducer = combineReducers({
  contacts: contactsReducer,
});

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk)
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;