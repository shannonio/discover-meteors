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
  celebrationMessage: "",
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
    const filtered = getFilteredMeteorites(get().meteorites, filters);

    set({ filters, filtered });
  },

  selectMeteorite: (meteorite) => {
    const alreadyDiscovered = !!get().discoveredIds[meteorite.id];
    const discoveredIds = { ...get().discoveredIds, [meteorite.id]: true };

    set({
      selectedMeteorite: meteorite,
      discoveredIds,
      celebrationMessage: alreadyDiscovered
        ? `☄️ Visiting ${meteorite.name} again!`
        : `🎉 You discovered ${meteorite.name}!`,
    });

    setTimeout(() => {
      if (get().celebrationMessage) {
        set({ celebrationMessage: "" });
      }
    }, 2200);
  },

  clearSelection: () => set({ selectedMeteorite: null }),

  selectRandomMeteorite: () => {
    const filtered = get().filtered;
    if (!filtered.length) return;

    const meteorite = filtered[Math.floor(Math.random() * filtered.length)];
    get().selectMeteorite(meteorite);
  },
}));
