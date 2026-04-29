import { makeAutoObservable } from "mobx";
import { api } from "src/api";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const groupsStore = makeAutoObservable({
  groups: [] as GroupContactsDto[],
  isLoading: false,

  *get() {
    this.isLoading = true;
    try {
      const result: GroupContactsDto[] = yield api.getGroups();
      this.groups = result;
    } catch (e) {
      console.error("Ошибка загрузки групп:", e);
    } finally {
      this.isLoading = false;
    }
  }
});