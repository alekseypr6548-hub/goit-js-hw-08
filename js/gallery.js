// ============================================================================
// 1. МАССИВ ИСХОДНЫХ ДАННЫХ ДЛЯ ГАЛЕРЕИ
// ============================================================================

// Массив объектов images. Каждый объект описывает одну карточку галереи и содержит 3 свойства:
// - preview: ссылка на маленькое изображение (для быстрой отрисовки сетки превью)
// - original: ссылка на полноразмерное изображение (для открытия в модальном окне)
// - description: текстовое описание картинки (подставляется в атрибут alt)
const images = [
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg",
    description: "Hokkaido Flower",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg",
    description: "Container Haulage Freight",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg",
    description: "Aerial Beach View",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg",
    description: "Flower Blooms",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg",
    description: "Alpine Mountains",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg",
    description: "Mountain Lake Sailing",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    description: "Alpine Spring Meadows",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    description: "Nature Landscape",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    description: "Lighthouse Coast Sea",
  },
];


// ============================================================================
// 2. ПОИСК КОНТЕЙНЕРА И ОТРИСОВКА ГАЛЕРЕИ В DOM
// ============================================================================

// Находим в HTML-документе пустой список <ul class="gallery"></ul>
// и сохраняем ссылку на этот DOM-элемент в константу galleryContainer.
const galleryContainer = document.querySelector(".gallery");

// Генерируем общую HTML-разметку для всех карточек галереи:
// - Метод .map() перебирает каждый объект массива images и возвращает новый массив HTML-строк.
// - Деструктуризация ({ preview, original, description }) сразу извлекает свойства объекта в переменные.
// - Внутри шаблонной строки формируем строго заданную структуру:
//   * <li class="gallery-item"> — элемент списка (карточка)
//   * <a class="gallery-link" href="${original}"> — ссылка на большое фото
//   * <img class="gallery-image" src="${preview}" data-source="${original}" alt="${description}" />:
//       - src: загружает уменьшенное превью
//       - data-source: собственный data-атрибут для хранения ссылки на большое изображение
//       - alt: текстовое описание изображения
// - Метод .join("") склеивает полученный массив строк в одну сплошную HTML-строку без запятых.
const galleryMarkup = images
  .map(
    ({ preview, original, description }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${original}">
          <img
            class="gallery-image"
            src="${preview}"
            data-source="${original}"
            alt="${description}"
          />
        </a>
      </li>
    `
  )
  .join("");

// Вставляем всю сгенерированную HTML-разметку внутрь <ul class="gallery"> за одну операцию
// ('beforeend' означает вставку в самый конец внутри родительского тега).
galleryContainer.insertAdjacentHTML("beforeend", galleryMarkup);

// ============================================================================
// 3. ДЕЛЕГИРОВАНИЕ СОБЫТИЙ И МОДАЛЬНОЕ ОКНО BASICLIGHTBOX
// ============================================================================

// Вешаем один общий слушатель события 'click' на весь родительский контейнер <ul class="gallery">
// вместо того чтобы вешать 9 отдельных слушателей на каждую картинку (прием "делегирование событий").
galleryContainer.addEventListener("click", handleGalleryClick);

/**
 * Функция-обработчик клика по галерее: проверяет, что кликнули именно по картинке,
 * достает ссылку на большое фото и открывает его в модальном окне basicLightbox.
 * @param {MouseEvent} event — объект события клика, который браузер передает автоматически
 */
function handleGalleryClick(event) {
  // 1. Отменяем стандартное действие браузера при клике на ссылку <a>:
  //    без event.preventDefault() браузер перейдет по адресу href или начнет скачивать картинку.
  event.preventDefault();

  // 2. Проверяем целевой элемент клика (event.target) с помощью паттерна Guard Clause:
  //    если у элемента, по которому кликнули, НЕТ класса "gallery-image" (например, пользователь
  //    кликнул в пустой отступ gap между карточками), немедленно выходим из функции (return).
  if (!event.target.classList.contains("gallery-image")) {
    return;
  }

  // 3. Считываем данные из HTML-атрибутов нажатого изображения <img>:
  //    - event.target.dataset.source достает значение атрибута data-source (ссылку на большое фото)
  //    - event.target.alt достает текстовое описание из атрибута alt
  const largeImageURL = event.target.dataset.source;
  const imageDescription = event.target.alt;

  // 4. Вызываем метод basicLightbox.create() из подключенной библиотеки basicLightbox,
  //    передавая ему шаблонную строку с HTML-разметкой полноразмерного изображения.
  //    Библиотека возвращает готовый объект-экземпляр модального окна (сохраняем его в instance).
  const instance = basicLightbox.create(`
    <img src="${largeImageURL}" alt="${imageDescription}" width="1112" height="640" />
  `);

  // 5. Вызываем метод .show() у созданного экземпляра instance,
  //    чтобы плавно открыть модальное окно поверх страницы.
  instance.show();
}
