# КР №5. SPA интернет-магазина на React

## Студент

ФИО: Климашевский Даниил Александрович

Группа: ЭФБО-07-25

## Выбранный вариант

React: React 19 + Vite, React Router, Material UI.

## Описание проекта

Учебное SPA-приложение интернет-магазина, разработанное в рамках дисциплины «Фронтенд и бэкенд разработка».

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

Предметная область: парусная школа и яхт-клуб «Парус» на Клязьминском водохранилище. Вместо товаров в каталоге курсы и занятия (для новичков, шкиперам, детям, регаты). Это та же предметная область, что в КР3 (HTML/CSS) и КР4 (JavaScript). Курсы в коде называются products, как в методических указаниях.

- Опубликованная версия: https://svpeditor.github.io/kr5-react-shop/
- Репозиторий: https://github.com/svpeditor/kr5-react-shop

## Запуск проекта

```bash
npm install
npm run dev       # локальный сервер разработки, http://localhost:5173/
npm run build     # сборка в папку dist
npm run preview   # просмотр сборки, http://localhost:4173/kr5-react-shop/
npm run deploy    # сборка и публикация на GitHub Pages (ветка gh-pages)
```

## Основные возможности

- каталог курсов с карточками;
- поиск по названию;
- фильтрация по категории;
- сортировка по цене, рейтингу и названию;
- страница курса по параметру маршрута;
- форма заявки с валидацией;
- маршрутизация и страница 404;
- API-слой и mock-данные в `public/products.json`;
- корзина «Мои записи», промокоды, избранное, тёмная тема и другие доработки (описаны ниже).

## Маршруты

| Маршрут | Компонент | Назначение |
|---|---|---|
| `/` | `HomePage` | главная страница и направления |
| `/catalog` | `CatalogPage` | каталог курсов |
| `/catalog/:productId` | `ProductPage` | подробная страница курса |
| `/order` | `OrderPage` | форма заявки |
| `/cart` | `CartPage` | корзина «Мои записи» |
| `/favorites` | `FavoritesPage` | избранные курсы |
| `*` | `NotFoundPage` | страница 404 |

Каталог понимает параметры адреса: `/catalog?q=лазер&category=beginner&sort=price-asc&page=2`.

Для переходов внутри приложения используются `Link` и `NavLink`, а не тег `a`, поэтому страница не перезагружается.

## Компоненты

| Компонент | Что делает |
|---|---|
| `Header` | шапка, меню, счётчики избранного и записей, переключатель темы |
| `CatalogControls` | поле поиска, выбор категории и сортировки |
| `ProductList` | сетка карточек, сообщение «курсы не найдены» |
| `ProductCard` | карточка курса: фото, категория, цена, рейтинг, кнопки |
| `ProductListSkeleton` | заглушки карточек во время загрузки |
| `FavoriteButton` | сердечко «в избранное» |
| `FormField` | поле формы на `TextField` с текстом ошибки |
| `OrderSummary` | курсы, скидка и сумма в форме заявки |
| `OrdersHistory` | список отправленных заявок |
| `ShopProvider` | общее состояние: записи, избранное, промокод |
| `ThemeModeProvider` | светлая или тёмная тема MUI |

Страницы лежат в `src/pages`, общие функции в `src/utils`, запросы в `src/api`, хуки контекста в `src/hooks`.

## Данные

Курсы лежат в `public/products.json`. У каждого курса есть поля:

| Поле | Пример |
|---|---|
| `id` | `3` |
| `title` | `Занятие на лодке Лазер` |
| `category` | `beginner`, `skipper`, `kids`, `regatta` |
| `price` | `3200` |
| `rating` | `4.5` |
| `isAvailable` | `true` (есть места) или `false` (набор закрыт) |
| `image` | `/images/laser.jpg` |
| `description`, `duration`, `group` | текст для страницы курса |

## Поиск, фильтрация и сортировка

Функции лежат в `src/utils/productUtils.js`: `searchProducts`, `filterProductsByCategory`, `sortProducts` и общая `getPreparedProducts`. Они не меняют исходный массив, а возвращают новый. Поиск не зависит от регистра. Значения поиска, категории, сортировки и номер страницы хранятся в адресе через `useSearchParams`, поэтому после перезагрузки фильтр не сбрасывается.

## Форма заявки

Форма на странице `/order` controlled: значения полей хранятся в состоянии `formData`, один обработчик `handleFieldChange` обслуживает все поля, включая чекбокс. Ошибки считает функция `validateOrderForm` из `src/utils/formValidation.js`: имя от 2 символов, корректный e-mail, телефон, комментарий пустой или от 10 символов, обязательное согласие на обработку данных. Ошибки показываются после первой попытки отправки. Черновик формы хранится в `localStorage`.

## API / mock-слой

Файл `src/api/productsApi.js` содержит `requestJson`, `getProducts` и `getProductById`. Компоненты не вызывают `fetch` сами, а обращаются к этим функциям. Отправка заявки вынесена в `src/api/ordersApi.js` (`sendOrder`), пока это имитация с задержкой.

Чтобы подключить настоящий backend, достаточно поменять адреса в API-слое:

```text
GET  /api/products
GET  /api/products/:id
POST /api/orders
```

## Самостоятельные доработки

Каждая доработка сделана в отдельной ветке и влита через Pull Request (PR #7 - #12).

| № | Доработка | Где в коде | Как проверить |
|---|---|---|---|
| 1 | Полноценная корзина «Мои записи»: добавление курса, количество мест (1-10), удаление, очистка | `context/ShopProvider.jsx`, `pages/CartPage.jsx` | нажать «Записаться» у курса, открыть `/cart`, менять количество кнопками `+` и `-` |
| 2 | Сумма заказа и промокоды `PARUS10` (минус 10%) и `VETER1000` (минус 1000 руб. от 20 000 руб.) | `utils/cartUtils.js` | на `/cart` ввести промокод и нажать «Применить» |
| 3 | Счётчики в шапке и уведомление `Snackbar` после добавления курса | `components/Header.jsx`, `pages/CatalogPage.jsx` | добавить курс в каталоге |
| 4 | Избранное: сердечко на карточке и странице курса, страница `/favorites` | `components/FavoriteButton.jsx`, `pages/FavoritesPage.jsx` | нажать на сердечко, открыть «Избранное» |
| 5 | Корзина, избранное, промокод, тема и заявки сохраняются в `localStorage` | `ShopProvider.jsx`, `ThemeModeProvider.jsx`, `OrderPage.jsx` | перезагрузить страницу |
| 6 | Фильтры каталога в адресе (`useSearchParams`), пагинация по 6 курсов, сортировка по рейтингу | `pages/CatalogPage.jsx`, `utils/productUtils.js` | выбрать категорию, перейти на 2 страницу, перезагрузить |
| 7 | Направления на главной открывают каталог с нужной категорией | `pages/HomePage.jsx` | нажать на карточку «Детям» |
| 8 | Заглушки карточек (`Skeleton`) во время загрузки | `components/ProductListSkeleton.jsx` | включить в DevTools медленную сеть и открыть каталог |
| 9 | Заявка: курсы из корзины со скидкой, согласие на обработку данных, имитация отправки с индикатором, номер заявки, история «Мои заявки» | `pages/OrderPage.jsx`, `api/ordersApi.js`, `components/OrderSummary.jsx`, `components/OrdersHistory.jsx` | добавить курс, заполнить форму, отправить |
| 10 | Тёмная тема с переключателем в шапке, по умолчанию берётся тема системы | `context/ThemeModeProvider.jsx`, `theme/muiTheme.js` | нажать на луну в шапке |
| 11 | Публикация на GitHub Pages: `base` в Vite, `basename` у роутера, копии `index.html` для всех маршрутов (прямые ссылки открываются с кодом 200), `404.html` для неизвестных адресов | `vite.config.js`, `main.jsx`, `api/productsApi.js` | открыть сразу адрес `/kr5-react-shop/catalog/3` |

Общие данные (корзина, избранное, промокод) хранятся в контексте `ShopContext`. Компоненты получают их через хук `useShop`, поэтому не нужно передавать корзину через props по всему дереву.

Черновик заявки теперь читается через ленивую инициализацию `useState(readDraft)`. В варианте с двумя `useEffect` из практики 21 в режиме `StrictMode` черновик мог перезаписаться пустой формой.

### Ключи localStorage

| Ключ | Что хранит |
|---|---|
| `kr5-react-shop-cart` | курсы в «Мои записи» и количество мест |
| `kr5-react-shop-favorites` | id избранных курсов |
| `kr5-react-shop-promo` | применённый промокод |
| `kr5-react-shop-order-draft` | черновик формы заявки |
| `kr5-react-shop-orders` | отправленные заявки |
| `kr5-react-shop-theme` | светлая или тёмная тема |

## Использованные компоненты Material UI

`AppBar`, `Toolbar`, `Box`, `Stack`, `Card`, `CardContent`, `CardActions`, `CardMedia`, `Typography`, `Button`, `Chip`, `TextField`, `FormControl`, `InputLabel`, `Select`, `MenuItem`, `Alert`, `CircularProgress`, `Paper`, `Badge`.

В доработках добавлены: `IconButton`, `Tooltip`, `Snackbar`, `Pagination`, `Skeleton`, `CardActionArea`, `Checkbox`, `FormControlLabel`, `FormHelperText`, `List`, `ListItem`, `ListItemText`, `Divider`.

Material UI отвечает только за внешний вид. Логика осталась в компонентах, API-слое, утилитах и состоянии.

## Структура проекта

```text
kr5-react-shop/
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── products.json
├── src/
│   ├── api/
│   │   ├── ordersApi.js
│   │   └── productsApi.js
│   ├── components/
│   │   ├── CatalogControls.jsx
│   │   ├── FavoriteButton.jsx
│   │   ├── FormField.jsx
│   │   ├── Header.jsx
│   │   ├── OrderSummary.jsx
│   │   ├── OrdersHistory.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── ProductListSkeleton.jsx
│   ├── context/
│   │   ├── ShopProvider.jsx
│   │   └── ThemeModeProvider.jsx
│   ├── hooks/
│   │   ├── useShop.js
│   │   └── useThemeMode.js
│   ├── pages/
│   │   ├── CartPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── OrderPage.jsx
│   │   └── ProductPage.jsx
│   ├── theme/
│   │   └── muiTheme.js
│   ├── utils/
│   │   ├── cartUtils.js
│   │   ├── formValidation.js
│   │   └── productUtils.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── README.md
└── package.json
```

## Выполнение по практическим работам

### Практическая работа №19

Выполнено:

- создан проект `kr5-react-shop` через Vite;
- проект запущен локально;
- очищен демонстрационный шаблон;
- подготовлена структура папки `src`;
- создан файл `src/data/products.js`;
- создан компонент `Header`;
- создан компонент `ProductCard`;
- создан компонент `ProductList`;
- курсы выводятся через React-компоненты;
- данные передаются через props;
- список выводится через `map()`;
- для элементов списка используется `key`;
- добавлены базовые стили.

### Практическая работа №20

Тема: «React: управление состоянием интерфейса. useState, обработчики событий, поиск, фильтрация и сортировка товаров».

Выполнено:

- создан компонент `CatalogPage`;
- создан компонент `CatalogControls`;
- функции обработки курсов вынесены в `src/utils/productUtils.js`;
- состояние поисковой строки через `useState`;
- состояние выбранной категории;
- состояние сортировки;
- поиск курсов по названию;
- фильтрация по категории (новички, шкиперы, дети, регаты);
- сортировка по цене и названию;
- вывод количества найденных курсов;
- пустое состояние каталога;
- базовый счётчик добавленных курсов;
- компоненты связаны через props.

### Практическая работа №21

Тема: «React: эффекты, controlled-поля формы, базовая валидация и сохранение состояния в localStorage».

Выполнено:

- создан компонент `FormField`;
- создана страница `OrderPage`;
- создан файл `src/utils/formValidation.js`;
- controlled-форма заявки, данные хранятся в состоянии `formData`;
- один обработчик изменения для всех полей;
- базовая валидация формы, ошибки выводятся на странице;
- `alert()` не используется;
- черновик формы сохраняется в `localStorage` и восстанавливается;
- кнопка очистки черновика;
- счётчик добавленных курсов сохраняется в `localStorage`;
- `useEffect` используется для синхронизации с `localStorage`.

Ошибки формы считаются обычной функцией `validateOrderForm` из `formData`, эффект для этого не нужен.

### Практическая работа №22

Тема: «React роутинг: использование маршрутизации и параметров - маршруты + параметры + страница 404».

Выполнено:

- установлен `react-router-dom`;
- приложение обёрнуто в `BrowserRouter`;
- маршруты через `Routes` и `Route`;
- главная страница `HomePage`;
- каталог перенесён на маршрут `/catalog`;
- страница курса `ProductPage` по маршруту `/catalog/:productId`;
- параметр получен через `useParams`;
- если курса нет, выводится «Товар не найден»;
- форма заявки на маршруте `/order`;
- заготовка корзины «Мои записи» на `/cart`;
- страница 404 `NotFoundPage`;
- навигация через `NavLink`;
- в карточках ссылки на подробную страницу.

### Практическая работа №23

Тема: «Извлечение данных из API и их обработка - получение данных из API + отображение списка/деталей».

Выполнено:

- создан файл `public/products.json`, данные курсов перенесены туда из `src/data/products.js` (старый файл удалён);
- создан файл `src/api/productsApi.js`;
- функции `requestJson`, `getProducts`, `getProductById`;
- каталог и страница курса получают данные через API-слой;
- состояния загрузки и ошибки;
- кнопка повторной загрузки (`reloadKey`);
- `AbortController` отменяет запрос, если пользователь ушёл со страницы.

### Практическая работа №24

Тема: «React forms + Material UI: улучшение интерфейса, доступные формы, сообщения об ошибках и единый визуальный стиль приложения».

Выполнено:

- установлен Material UI (`@mui/material`, `@emotion/react`, `@emotion/styled`) и иконки `@mui/icons-material`;
- создана тема `src/theme/muiTheme.js` (основной цвет синий, как на сайте «Парус»);
- приложение обёрнуто в `ThemeProvider`, подключён `CssBaseline`;
- обновлены шапка, карточки курсов, элементы управления каталогом;
- форма заявки на `TextField`, ошибки через `error` и `helperText`;
- сообщения через `Alert`;
- загрузка через `CircularProgress`, ошибка через `Alert` с кнопкой повтора;
- React Router и API-слой остались без изменений.

Активная кнопка меню определяется через `useLocation`: у кнопки активного раздела вариант `contained`.
