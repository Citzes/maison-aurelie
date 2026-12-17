function safeStorage(type) {
  return {
    get(key) {
      try { return window[type].getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { window[type].setItem(key, value); return true; } catch { return false; }
    },
    remove(key) {
      try { window[type].removeItem(key); } catch { }
    },
  };
}

export const local = safeStorage("localStorage");
export const session = safeStorage("sessionStorage");
