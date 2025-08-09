import { createStore, get, set, del, getMany, setMany, delMany, keys, update } from 'idb-keyval';

// Stores séparés
const themeStore = createStore('moodspace-db', 'theme-store');
const customThemeStore = createStore("moodspace-db", "custom-theme");
const moodStore = createStore('moodspace-db', 'mood-store');
const cardStore = createStore('moodspace-db', 'card-store');

export const idbStorage = {
  // 🎨 THEME
  async setTheme(value: string) {
    return set('theme', value, themeStore);
  },
  async getTheme(): Promise<string | undefined> {
    return get('theme', themeStore);
  },
  async deleteTheme() {
    return del('theme', themeStore);
  },

  // CUSTOM THEME
  async setCustomTheme(value: any) {
    return set("custom-theme", value, customThemeStore);
  },
  async getCustomTheme(): Promise<any | undefined> {
    return get("custom-theme", customThemeStore);
  },
  async deleteCustomTheme() {
    return del("custom-theme", customThemeStore);
  },

  // 😊 MOODS
  async addMood(mood: { id: string; date: string; value: string }) {
    return set(mood.id, mood, moodStore);
  },
  async getMood(id: string) {
    return get(id, moodStore);
  },
  async getAllMoods() {
    const allKeys = await keys(moodStore);
    const moods = await getMany(allKeys, moodStore);
    return moods;
  },
  async deleteMood(id: string) {
    return del(id, moodStore);
  },

  // 🃏 CARDS
  async addCard(card: { id: string; title: string; content: string }) {
    return set(card.id, card, cardStore);
  },
  async getAllCards() {
    const allKeys = await keys(cardStore);
    return getMany(allKeys, cardStore);
  },
  async deleteCard(id: string) {
    return del(id, cardStore);
  },
};
