(() => {
  const directory = new URL('.', window.location.href).pathname;
  const key = 'trilha-da-palavra:prototipo:' + directory;
  let state = null;
  try {
    state = JSON.parse(window.localStorage.getItem(key));
  } catch {
    // The prototype still runs for the current visit if browser storage is unavailable.
  }
  window.openai = {
    get widgetState() { return state; },
    async setWidgetState(snapshot) {
      state = snapshot;
      try {
        window.localStorage.setItem(key, JSON.stringify(snapshot));
      } catch {
        // Preserve the current in-memory progress when saving is unavailable.
      }
    }
  };
})();