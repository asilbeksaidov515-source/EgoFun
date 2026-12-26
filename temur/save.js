// Amir Temur: 1370 — Buyuk Imperiya (Saqlash tizimi: localStorage + JSON Export/Import)
window.TEMUR_SAVE = (() => {
  const KEY = "temur_1370_empire_save_v1";
  const SCHEMA_VERSION = 1;

  function save(state) {
    try {
      const payload = {
        schemaVersion: SCHEMA_VERSION,
        savedAt: new Date().toISOString(),
        state
      };
      localStorage.setItem(KEY, JSON.stringify(payload));
      return true;
    } catch (e) {
      console.error("Saqlashda xatolik:", e);
      return false;
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) return null;
      return parsed.state;
    } catch (e) {
      console.error("O‘qishda xatolik:", e);
      return null;
    }
  }

  function clear() {
    try {
      localStorage.removeItem(KEY);
      return true;
    } catch (_) {
      return false;
    }
  }

  function hasSave() {
    return !!localStorage.getItem(KEY);
  }

  function exportJson(state) {
    const payload = {
      schemaVersion: SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `temur-1370-save-${state.year || 1370}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importJson(file, onLoaded, onError) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed || !parsed.state) {
          throw new Error("Noto‘g‘ri saqlash fayli");
        }
        save(parsed.state);
        if (typeof onLoaded === "function") onLoaded(parsed.state);
      } catch (err) {
        if (typeof onError === "function") onError(err);
      }
    };
    reader.onerror = () => {
      if (typeof onError === "function") onError(new Error("Faylni o‘qib bo‘lmadi"));
    };
    reader.readAsText(file);
  }

  return { save, load, clear, hasSave, exportJson, importJson };
})();
