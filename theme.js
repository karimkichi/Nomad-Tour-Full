(() => {
  const themeDialog = document.querySelector("#theme-dialog");
  if (!themeDialog) return;

  const storageKey = "kochovnik-site-theme";
  const availableThemes = new Set(["silk", "lagoon", "sunset", "lavender"]);
  const themeInputs = [...themeDialog.querySelectorAll('input[name="site-theme"]')];
  const status = themeDialog.querySelector("#theme-status");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const selectedTheme = availableThemes.has(theme) ? theme : "silk";
    document.documentElement.dataset.theme = selectedTheme;
    themeInputs.forEach((input) => {
      input.checked = input.value === selectedTheme;
    });
    if (themeColorMeta) {
      themeColorMeta.content = getComputedStyle(document.documentElement)
        .getPropertyValue("--paper")
        .trim();
    }
    return selectedTheme;
  };

  const persistTheme = (theme) => {
    const selectedTheme = applyTheme(theme);
    try {
      localStorage.setItem(storageKey, selectedTheme);
      status.textContent = "Цвета сохранены в этом браузере.";
    } catch (error) {
      status.textContent = "Цвета применены, но браузер не разрешил их сохранить.";
      console.error("Could not save the selected site theme.", error);
    }
  };

  try {
    const savedTheme = localStorage.getItem(storageKey);
    applyTheme(availableThemes.has(savedTheme) ? savedTheme : "silk");
  } catch (error) {
    applyTheme("silk");
    status.textContent = "Не удалось загрузить сохранённую тему.";
    console.error("Could not load the saved site theme.", error);
  }

  document.querySelectorAll("[data-open-theme]").forEach((button) => {
    button.addEventListener("click", () => themeDialog.showModal());
  });

  themeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) persistTheme(input.value);
    });
  });

  themeDialog.querySelector("[data-reset-theme]").addEventListener("click", () => {
    persistTheme("silk");
  });

  themeDialog.querySelector("[data-close-theme]").addEventListener("click", () => {
    themeDialog.close();
  });

  themeDialog.addEventListener("click", (event) => {
    if (event.target === themeDialog) themeDialog.close();
  });
})();
