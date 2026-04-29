import { makeAutoObservable } from "mobx";
import { api } from "src/api";
import { groupsStore } from "src/mobx/groups/store";
import { ContactDto } from "src/types/dto/ContactDto";

export const contactsStore = makeAutoObservable({
  contacts: [] as ContactDto[],
  isLoading: false,
  filters: { name: '', groupId: '' },

  setFilters(name: string, groupId: string) {
    this.filters.name = name;
    this.filters.groupId = groupId;
  },

  *get() {
    this.isLoading = true;
    try {
      const result: ContactDto[] = yield api.getContacts();
      this.contacts = result; 
    } catch (e) {
      console.error(e);
    } finally {
      this.isLoading = false;
    }
  },

  get filteredContacts(): ContactDto[] {   
    return this.contacts.filter((contact) => {
      const nameMatch = contact.name
        .toLowerCase()
        .includes(this.filters.name.toLowerCase());

      if (!this.filters.groupId) return nameMatch;

      const selectedGroup = groupsStore.groups.find(
        (g) => String(g.id) === String(this.filters.groupId)
      );

      const groupMatch = selectedGroup 
        ? selectedGroup.contactIds.includes(contact.id) 
        : false;

      return nameMatch && groupMatch;
    });
  }
});