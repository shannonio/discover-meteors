import { create } from "zustand";

const getFilteredMeteorites = (meteorites, filters) => {
  return meteorites.filter((m) => {
    const matchesYear = m.yearNum <= filters.year;
    const matchesFall = filters.fall === "all" || m.fall === filters.fall;
    const matchesSearch =
      !filters.search ||
      m.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      m.recclass.toLowerCase().includes(filters.search.toLowerCase());

    return matchesYear && matchesFall && matchesSearch;
  });
};

export const useStore = create((set, get) => ({
  meteorites: [],
  filtered: [],
  loading: true,
  selectedMeteorite: null,
  discoveredIds: {},
  filters: {
    year: 2020,
    playing: false,
    fall: "all",
    search: "",
    discoveryMode: false,
  },

  setMeteorites: (data) => {
    const filters = get().filters;
    const filtered = getFilteredMeteorites(data, filters);
    set({
      meteorites: data,
      filtered,
      loading: false,
    });
  },

  setFilters: (newFilters) => {
    const filters = { ...get().filters, ...newFilters };
    const meteorites = get().meteorites;
    const filtered = getFilteredMeteorites(meteorites, filters);

    const params = new URLSearchParams({
      year: String(filters.year),
      fall: filters.fall,
      search: filters.search,
      discoveryMode: String(filters.discoveryMode),
    });

    window.history.replaceState({}, "", `?${params.toString()}`);

    set({ filters, filtered });
  },

  selectMeteorite: (meteorite) => {
    const discoveredIds = { ...get().discoveredIds, [meteorite.id]: true };
    set({
      selectedMeteorite: meteorite,
      discoveredIds,
    });
  },

  clearSelection: () => {
    set({ selectedMeteorite: null });
  },
}));
