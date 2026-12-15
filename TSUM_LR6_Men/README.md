# Обновление каталога

Женское — 4 товара; Мужское — 5 товаров. Все фото локальные. Учебные инструменты скрыты с главной страницы, алгоритмы сохранены в frontend/modules. В формах добавления и редактирования можно выбирать раздел.

Запуск: `npm install`, затем `npm start`; открыть http://localhost:3000.

# ЦУМ — лабораторная работа №6

Продолжение ЛР 4–5 и ДЗ. Четыре исходных товара, фотографии JPG, полнотекстовый поиск, CRUD, задачи на коллекции и GLB-модель My Sicily сохранены.

## Быстрый запуск (Windows / VS Code)
1. Распакуйте архив в отдельную папку. Откройте именно папку, где виден package.json (не внешнюю папку).
2. Остановите старый сервер Ctrl+C. Используйте Node.js 20 или 22.
3. В терминале выполните `npm install`, затем `npm start`.
4. Откройте http://localhost:3000. Live Server не нужен. Отключите CORS Unblock.

`npm start` сначала выполняет настоящий Vite build, затем запускает Express. Выход сборки — public/assets/bundle.js и CSS/медиа. Исходники находятся в frontend и не раздаются сервером. Source maps отключены. Three.js, GLTFLoader и OrbitControls включаются в один JS bundle через inlineDynamicImports. HTML, CSS, фото и GLB остаются отдельными ресурсами — это нормально.

## Две ветки для сдачи
После npm install выполните `npm run branches`. Скрипт сначала собирает Vite, затем создаёт НОВЫЙ локальный Git-репозиторий в branches-output (Git должен быть установлен). Существующий репозиторий не меняется. Ветки независимые снимки:
- lab6: frontend, vite.config.mjs, package.json — исходники, без собранного public.
- lab4: src, public (сборка), package.json, postman — API и bundle, без frontend.

В терминале `cd branches-output`, `git branch`, `git switch lab4`, `npm install`, `npm start`. Откройте localhost:3000. Чтобы показать исходники, после остановки сервера используйте `git switch lab6`. Чтобы вернуться к показу, `git switch lab4`. Если GitHub уже содержит ветки преподавателя, переносите содержимое соответствующих снимков в существующие ветки вручную, не заменяйте историю и не используйте force push. Скрипт не отправляет данные на GitHub.

## Порядок защиты
1. В ветке lab4 запустить сервер. Отключить расширение CORS Unblock.
2. F12 → Network → Fetch/XHR. Обновить страницу: GET /stocks (200), Type fetch.
3. Поиск «подборка» или «сумка»: GET /stocks?q=... (200). Открыть Подробнее: GET /stocks/2 (200).
4. Создать временную карточку (POST 201), изменить её (PATCH 200), удалить (DELETE 204).
5. В Headers сравнить URL страницы и Request URL: один origin (scheme + host + port). Не требуется Access-Control-Allow-Origin. Нет ошибки CORS, расширение не требуется.
6. F12 → Sources → localhost:3000 → assets → bundle.js. Исходных pages, modules, components нет. Другие ресурсы (HTML, CSS, JPG, GLB) допустимы. Файлы исходников через HTTP должны давать 404.
7. В исходниках lab6 показать modules/ajax.js (fetch, await, проверка response.ok), pages/MainPage.js, StockPage.js, CreatePage.js, components/StockFormComponent.js и vite.config.mjs.

## Контрольные вопросы
- Promise — объект результата асинхронной операции. Pending, fulfilled, rejected. then обрабатывает успешный результат, catch — ошибку, finally выполняется при любом исходе.
- fetch — браузерная функция HTTP-запросов, возвращает Promise<Response>. response.json() тоже возвращает Promise. HTTP 404/500 сами по себе не отклоняют fetch, поэтому проверяем response.ok; 204 не содержит JSON.
- async/await — синтаксис работы с Promise. async всегда возвращает Promise; await приостанавливает только текущую async-функцию, а не весь браузер. Ошибки обрабатываются try/catch.
- Bundler — инструмент объединения модулей и зависимостей в готовую сборку. Здесь Vite (Rollup в production). sourcemap: false не публикует карту исходников.
- Babel — транспилятор JavaScript, например переводит современный синтаксис в более совместимый. В этом проекте отдельно не используется.
- TypeScript — JavaScript со статической типизацией; типы проверяются и удаляются при преобразовании в JS. В проекте используется JavaScript, не TypeScript.
- Same origin — совпадают схема, хост и порт. Сервер раздаёт и API, и сборку, поэтому запросы не являются cross-origin.

## Проверки
npm run test:unit — локальные тесты fetch с подменённым транспортом, поиска, CRUD сервиса, коллекций, структуры GLB. npm test — также настоящий HTTP-тест Express (после npm install). npm run build — сборка Vite. В среде подготовки 12 unit-тестов прошли, но npm registry недоступен (EAI_AGAIN), поэтому настоящий build, HTTP и браузер не проверены. Архив содержит исходники и автоматические команды, не готовый Vite bundle; не выдавайте его за уже выполненную сборку.
