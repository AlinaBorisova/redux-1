import { ContactDto } from "src/types/dto/ContactDto";
import { ContactsAction, CONTACTS_FETCH_ERROR, CONTACTS_FETCH_START, CONTACTS_FETCH_SUCCESS, CONTACTS_SET_FILTERS } from "./actionsContactsList";

interface ContactsState {
  contacts: ContactDto[];
  loading: boolean;
  error: string | null;
  filters: {
    name: string;
    groupId: string;
  }
}

export const initialState: ContactsState = {
  contacts: [],
  loading: false,
  error: null,
  filters: {
    name: '',
    groupId: ''
  }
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
    case CONTACTS_SET_FILTERS:
      return {
        ...state,
        filters: action.payload.filters,
      };
    default:
      return state;
  }
};