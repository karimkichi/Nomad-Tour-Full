(() => {
  const supportedLanguages = ["ru", "kk", "ky", "tg", "tk", "uz", "zh-CN", "en"];
  const translationTargets = supportedLanguages.filter((language) => language !== "ru");
  const widgetHost = document.createElement("div");
  widgetHost.id = "google_translate_element";
  widgetHost.className = "google-translate-widget";
  widgetHost.setAttribute("aria-label", "Google Translate");
  document.body.appendChild(widgetHost);

  const status = document.createElement("p");
  status.className = "google-translate-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.hidden = true;
  document.body.appendChild(status);

  let ready = false;
  let timeoutId;
  const reportFailure = (message) => {
    status.textContent = message;
    status.hidden = false;
    console.error(message);
  };

  const applyGoogleLanguage = (language, force = false) => {
    if (!ready) return;
    const selector = widgetHost.querySelector("select.goog-te-combo");
    if (!selector) return;

    const availableLanguages = new Set(Array.from(selector.options, (option) => option.value));
    const target = language === "ru" && !availableLanguages.has("ru") ? "" : language;
    const optionExists = availableLanguages.has(target);
    if (!optionExists) {
      reportFailure(`Google Translate не поддерживает язык (${language}); часть содержимого останется на русском.`);
      return;
    }

    if (selector.value === target && !force) return;
    selector.value = target;
    selector.dispatchEvent(new Event("change"));
    status.hidden = true;
  };

  window.googleTranslateElementInit = () => {
    try {
      new window.google.translate.TranslateElement({
        pageLanguage: "ru",
        includedLanguages: supportedLanguages.join(","),
        autoDisplay: false
      }, widgetHost.id);

      const waitForSelector = (attempt = 0) => {
        const selector = widgetHost.querySelector("select.goog-te-combo");
        const availableLanguages = new Set(Array.from(selector?.options || [], (option) => option.value));
        if (selector && translationTargets.every((language) => availableLanguages.has(language))) {
          selector.setAttribute("tabindex", "-1");
          selector.setAttribute("aria-hidden", "true");
          ready = true;
          window.clearTimeout(timeoutId);
          applyGoogleLanguage(window.NomadI18n?.language || "ru");
          return;
        }
        if (attempt >= 50) {
          reportFailure("Google Translate не загрузил список языков. Проверьте подключение к интернету.");
          return;
        }
        window.setTimeout(() => waitForSelector(attempt + 1), 100);
      };
      waitForSelector();
    } catch {
      reportFailure("Не удалось запустить Google Translate. Продолжаем с локальными переводами.");
    }
  };

  document.addEventListener("nomad:language-change", (event) => {
    window.setTimeout(() => applyGoogleLanguage(event.detail.language, true), 150);
  });

  timeoutId = window.setTimeout(() => {
    if (!ready) {
      reportFailure("Google Translate недоступен. Проверьте подключение к интернету; часть текста останется на русском.");
    }
  }, 12000);

  const script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  script.onerror = () => {
    window.clearTimeout(timeoutId);
    reportFailure("Не удалось загрузить Google Translate. Проверьте подключение к интернету.");
  };
  document.head.appendChild(script);
})();
