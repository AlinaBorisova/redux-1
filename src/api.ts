import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

class Api {
  async fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    return response.json();
  }

  getContacts(): Promise<ContactDto[]> {
    return this.fetchJson<ContactDto[]>('https://mocki.io/v1/76e6e932-7064-45b8-aa03-3a6e31a76829');
  }

  getGroups(): Promise<GroupContactsDto[]> {
    return this.fetchJson<GroupContactsDto[]>('https://mocki.io/v1/a4d6edce-6d35-476e-9c52-67fa782c9dd8');
  }
}

export const api = new Api();