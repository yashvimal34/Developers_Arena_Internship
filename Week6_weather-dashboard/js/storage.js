/* Local Storage helpers for user preferences. */
const STORAGE_KEYS = {
  unit: "weatherly_unit",
  favorites: "weatherly_favorites",
  lastCity: "weatherly_last_city"
};

const Storage = {
  get(key, fallback = null) {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? fallback : JSON.parse(saved);
    } catch (error) {
      console.warn("Could not read saved preference:", error);
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("Could not save preference:", error);
      return false;
    }
  },

  getUnit() {
    return this.get(STORAGE_KEYS.unit, "metric");
  },

  saveUnit(unit) {
    return this.set(STORAGE_KEYS.unit, unit);
  },

  getFavorites() {
    return this.get(STORAGE_KEYS.favorites, []);
  },

  saveFavorites(cities) {
    return this.set(STORAGE_KEYS.favorites, cities);
  },

  getLastCity() {
    return this.get(STORAGE_KEYS.lastCity, "");
  },

  saveLastCity(city) {
    return this.set(STORAGE_KEYS.lastCity, city);
  }
};
