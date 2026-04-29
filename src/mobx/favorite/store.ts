import { makeAutoObservable } from "mobx";
import { api } from "src/api";

export const favoritesStore = makeAutoObservable({
  favorite: [] as string[],
  isLoading: false,

  *get() {
    this.isLoading = true;
    try {
      const result: string[] = yield api.getFavorite();
      this.favorite = result;
    } catch (e) {
      console.error(e);
    } finally {
      this.isLoading = false;
    }
  }
});