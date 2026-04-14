import { RootState } from "./store";
import { ThunkAction } from "redux-thunk";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const GROUPS_FETCH_START = 'GROUPS_FETCH_START' as const;
export const GROUPS_FETCH_SUCCESS = 'GROUPS_FETCH_SUCCESS' as const;
export const GROUPS_FETCH_ERROR = 'GROUPS_FETCH_ERROR' as const;

interface GroupsFetchStartAction {
  type: typeof GROUPS_FETCH_START;
};

interface GroupsFetchSuccessAction {
  type: typeof GROUPS_FETCH_SUCCESS;
  payload: {
    groups: GroupContactsDto[];
  };
};

interface GroupsFetchErrorAction {
  type: typeof GROUPS_FETCH_ERROR;
  payload: {
    error: string;
  };
};
export const groupsFetchStartActionCreator = () => ({
  type: GROUPS_FETCH_START,
});

export const groupsFetchSuccessActionCreator = (groups: GroupContactsDto[]) => ({
  type: GROUPS_FETCH_SUCCESS,
  payload: {
    groups,
  }
});

export const groupsFetchErrorActionCreator = (error: string) => ({
  type: GROUPS_FETCH_ERROR,
  payload: {
    error,
  }
});

export const fetchGroups = (): ThunkAction<void, RootState, unknown, GroupsAction> => {
  return async (dispatch) => {
    dispatch(groupsFetchStartActionCreator());

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response = await fetch('/__data__/group-contacts.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch groups');
      }
      const dataJson = await response.json();
      console.log("Данные из файла:", dataJson);

      dispatch(groupsFetchSuccessActionCreator(dataJson));
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
      dispatch(groupsFetchErrorActionCreator('Error fetching contacts'));
    }
  };
};

export type GroupsAction = 
  GroupsFetchStartAction 
| GroupsFetchSuccessAction
| GroupsFetchErrorAction;