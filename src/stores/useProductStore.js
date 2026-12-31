
import { create } from "zustand";

const useProductStore = create((set) => ({
  // State
  searchText: "",
  filter: "all",
  favoriteIds: [],

  // Actions
  setSearchText: (text) =>
    set({ searchText: text }),

  setFilter: (filter) =>
    set({ filter }),

  toggleFavorite: (id) =>
    set((state) => ({
      favoriteIds: state.favoriteIds.includes(id)
        ? state.favoriteIds.filter((item) => item !== id)
        : [...state.favoriteIds, id],
    })),
}));

export default useProductStore;
