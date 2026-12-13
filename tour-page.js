const tourDetailRoot = document.querySelector("#tour-detail");
const tourParams = new URLSearchParams(window.location.search);
const selectedTour = window.NomadTourData.tours.find((tour) => tour.id === tourParams.get("tour"));
const tourBackgrounds = {
  kazakhstan: "assets/images/backgrounds/kazakhstan.jpg",
  uzbekistan: "assets/images/backgrounds/uzbekistan.jpg",
  kyrgyzstan: "assets/images/backgrounds/kyrgyzstan.jpg",
  tajikistan: "assets/images/backgrounds/tajikistan.jpg",
  turkmenistan: "assets/images/backgrounds/turkmenistan.jpg",
  china: "assets/images/backgrounds/china.jpg",
  combo: "assets/images/backgrounds/uzbekistan.jpg"
};

const escapeTourPageHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

const formatTourPagePrice = (value) => `$${Number(value).toLocaleString("en-US")}`;

if (!selectedTour) {
  document.title = "Программа не найдена — Кочевник";
  tourDetailRoot.innerHTML = `
    <section class="tour-detail-not-found">
      <p class="eyebrow"><span class="eyebrow-line"></span> Авторские маршруты</p>
      <h1>Не нашли эту программу</h1>
      <p>Вернитесь в каталог, чтобы выбрать доступный маршрут.</p>
      <a class="button button-dark" href="index.html#catalog">Все туры <span aria-hidden="true">↗</span></a>
    </section>
  `;
} else {
  const details = window.NomadTourDetails[selectedTour.id];
  if (!details || details.gallery.length !== 5) {
    throw new Error(`Tour details are incomplete for ${selectedTour.id}.`);
  }

  const countryName = window.NomadI18n
    ? window.NomadI18n.translate(window.NomadTourData.countryNames[selectedTour.country])
    : window.NomadTourData.countryNames[selectedTour.country];
  const tourType = window.NomadI18n
    ? window.NomadI18n.translate(window.NomadTourData.tourTypes[selectedTour.type])
    : window.NomadTourData.tourTypes[selectedTour.type];
  const tourTitle = window.NomadI18n ? window.NomadI18n.translate(selectedTour.title) : selectedTour.title;
  const tourDate = window.NomadI18n ? window.NomadI18n.formatDate(selectedTour.date) : selectedTour.date;
  const background = tourBackgrounds[selectedTour.country];
  const photoCards = details.gallery.map((photo, index) => `
    <figure class="tour-detail-photo">
      <img src="${escapeTourPageHtml(photo.src)}" alt="${escapeTourPageHtml(photo.alt)}" loading="${index < 2 ? "eager" : "lazy"}">
      <figcaption>${escapeTourPageHtml(photo.alt)}</figcaption>
      ${renderImageCredit(photo.src)}
    </figure>
  `).join("");
  const itinerary = selectedTour.program.map((day, index) => `
    <li><span>${window.NomadI18n ? window.NomadI18n.translate("День") : "День"} ${String(index + 1).padStart(2, "0")}</span><p>${escapeTourPageHtml(day)}</p></li>
  `).join("");
  const included = selectedTour.included.map((item) => `<li>${escapeTourPageHtml(item)}</li>`).join("");
  const bookingUrl = `index.html?country=${encodeURIComponent(selectedTour.country)}&amp;tour=${encodeURIComponent(selectedTour.id)}#catalog`;

  document.title = `${tourTitle} — ${window.NomadI18n ? window.NomadI18n.translate("Программа тура") : "программа тура"} | Кочевник`;
  tourDetailRoot.innerHTML = `
    <section class="tour-detail-hero" style="--tour-cover: url('${escapeTourPageHtml(background)}')">
      <div class="tour-detail-hero-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> ${escapeTourPageHtml(countryName)} · ${escapeTourPageHtml(tourType)}</p>
        <h1>${escapeTourPageHtml(tourTitle)}</h1>
        <p class="tour-detail-purpose">${escapeTourPageHtml(details.purpose)}</p>
        <div class="tour-detail-facts">
          <span>${window.NomadI18n ? window.NomadI18n.formatDays(selectedTour.days) : `${selectedTour.days} дней`}</span>
          <span>${window.NomadI18n ? window.NomadI18n.translate("Выезд:") : "Выезд:"} ${escapeTourPageHtml(tourDate)}</span>
          <span>от ${formatTourPagePrice(selectedTour.price)} / человек</span>
        </div>
        <a class="button button-dark" href="${bookingUrl}">Выбрать этот тур <span aria-hidden="true">↗</span></a>
      </div>
      ${renderImageCredit(background)}
    </section>
    <section class="tour-detail-section tour-detail-gallery-section">
      <p class="eyebrow"><span class="eyebrow-line"></span> Впечатления в фотографиях</p>
      <h2>Посмотрите, что ждёт<br><em>вас в пути.</em></h2>
      <div class="tour-detail-gallery">${photoCards}</div>
    </section>
    <section class="tour-detail-section tour-detail-story-section">
      <div class="tour-detail-story">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span> Цель путешествия</p>
          <h2>Не просто увидеть,<br><em>а почувствовать место.</em></h2>
          <p>${escapeTourPageHtml(details.purpose)}</p>
        </div>
        <div class="tour-detail-history">
          <p class="eyebrow"><span class="eyebrow-line"></span> История маршрута</p>
          <p>${escapeTourPageHtml(details.story)}</p>
        </div>
      </div>
    </section>
    <section class="tour-detail-section tour-detail-program-section">
      <div class="tour-detail-program">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span> Подробный план</p>
          <h2>Программа<br><em>по дням.</em></h2>
          <ol class="tour-detail-itinerary">${itinerary}</ol>
        </div>
        <aside class="tour-detail-included">
          <p class="eyebrow"><span class="eyebrow-line"></span> Всё важное учтено</p>
          <h2>В стоимость<br><em>включено.</em></h2>
          <ul>${included}</ul>
          <p class="tour-detail-price">от ${formatTourPagePrice(selectedTour.price)} <small>/ человек</small></p>
          <a class="button button-dark" href="${bookingUrl}">Забронировать <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </section>
  `;
}
