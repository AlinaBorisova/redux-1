import { ContactDto } from "src/types/dto/ContactDto";
import { ContactsAction, CONTACTS_FETCH_ERROR, CONTACTS_FETCH_START, CONTACTS_FETCH_SUCCESS } from "./actions";

interface ContactsState {
  contacts: ContactDto[];
  loading: boolean;
  error: string | null;
}

export const initialState: ContactsState = {
  contacts: [],
  loading: false,
  error: null,
};

export const contactsReducer = (state = initialState, action: ContactsAction) => {
  switch (action.type) {
    case CONTACTS_FETCH_START:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case CONTACTS_FETCH_SUCCESS:
      return {
        ...state,
        contacts: action.payload.contacts,
        loading: false,
        error: null,
      };
    case CONTACTS_FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };
    default:
      return state;
  }
};