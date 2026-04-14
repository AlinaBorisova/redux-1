import { combineReducers, createStore } from "redux";
import { contactsReducer } from "./contactsReducer";
import { applyMiddleware } from "redux";
import { thunk } from 'redux-thunk';
import { groupsReducer } from "./groupsReducer";

const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
});

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk)
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;