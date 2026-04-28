import { GroupsAction, GROUPS_FETCH_ERROR, GROUPS_FETCH_START, GROUPS_FETCH_SUCCESS } from "./actionsGroups";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

interface GroupsState {
  groups: GroupContactsDto[];
  loading: boolean;
  error: string | null;
}

export const initialState: GroupsState = {
  groups: [],
  loading: false,
  error: null,
};

export const groupsReducer = (state = initialState, action: GroupsAction) => {
  switch (action.type) {
    case GROUPS_FETCH_START:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case GROUPS_FETCH_SUCCESS:
      return {
        ...state,
        groups: action.payload.groups,
        loading: false,
        error: null,
      };
    case GROUPS_FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };
    default:
      return state;
  }
};