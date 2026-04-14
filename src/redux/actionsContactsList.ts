import { ContactDto } from "src/types/dto/ContactDto";
import { RootState } from "./store";
import { ThunkAction } from "redux-thunk";

export const CONTACTS_FETCH_START = 'CONTACTS_FETCH_START' as const;
export const CONTACTS_FETCH_SUCCESS = 'CONTACTS_FETCH_SUCCESS' as const;
export const CONTACTS_FETCH_ERROR = 'CONTACTS_FETCH_ERROR' as const;

export const CONTACTS_SET_FILTERS = 'CONTACTS_SET_FILTERS' as const;

interface ContactsFetchStartAction {
  type: typeof CONTACTS_FETCH_START;
};

interface ContactsFetchSuccessAction {
  type: typeof CONTACTS_FETCH_SUCCESS;
  payload: {
    contacts: ContactDto[];
  };
};

interface ContactsFetchErrorAction {
  type: typeof CONTACTS_FETCH_ERROR;
  payload: {
    error: string;
  };
};

interface ContactsSetFiltersAction {
  type: typeof CONTACTS_SET_FILTERS;
  payload: {
    filters: {
      name: string;
      groupId: string;
    };
  };
};

export const contactsFetchStartActionCreator = () => ({
  type: CONTACTS_FETCH_START,
});

export const contactsFetchSuccessActionCreator = (contacts: ContactDto[]) => ({
  type: CONTACTS_FETCH_SUCCESS,
  payload: {
    contacts,
  }
});

export const contactsFetchErrorActionCreator = (error: string) => ({
  type: CONTACTS_FETCH_ERROR,
  payload: {
    error,
  }
});

export const contactsSetFiltersActionCreator = (filters: { name: string; groupId: string; }) => ({
  type: CONTACTS_SET_FILTERS,
  payload: {
    filters,
  }
});

export const fetchContacts = (): ThunkAction<void, RootState, unknown, ContactsAction> => {
  return async (dispatch) => {
    dispatch(contactsFetchStartActionCreator());

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response = await fetch('/__data__/contacts.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch contacts');
      }
      const dataJson = await response.json();
      console.log("Данные из файла:", dataJson);

      dispatch(contactsFetchSuccessActionCreator(dataJson));
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
      dispatch(contactsFetchErrorActionCreator('Error fetching contacts'));
    }
  };
};

export type ContactsAction = 
  ContactsFetchStartAction 
| ContactsFetchSuccessAction
| ContactsFetchErrorAction
| ContactsSetFiltersAction;