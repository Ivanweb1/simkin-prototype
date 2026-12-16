# Аудит текущего сайта `simkin.ru` и карта URL / 301-редиректов для переезда на WordPress

Собрано: 2026-12-16 (headless Chrome + полный обход `sitemap.xml` и внутренних ссылок).

## 1. Главные технические находки на текущем `simkin.ru`

| Параметр | Текущее значение на `simkin.ru` | Что сделать при переезде на WordPress |
|---|---|---|
| **Текущая CMS** | **MODX Revolution** (`x-powered-by: MODX Revolution`) | Текущий сайт **не на WordPress**. На Timeweb нужно развернуть чистый WordPress (на стейджинге), а не обновлять существующую тему. |
| **Веб-сервер / хостинг** | `nginx/1.30.9`, Timeweb (РФ, `185.114.247.232`) | Хостинг остаётся прежним; сделать полный бэкап MODX + БД перед переключением. |
| **Редиректы зеркал** | `http://simkin.ru` → `301` → `https://simkin.ru/`<br>`http://www.simkin.ru` → `301` → `https://simkin.ru/`<br>**Баг:** `https://www.simkin.ru` → `301` → `http://simkin.ru/` → `301` → `https://simkin.ru/` (2 прыжка через HTTP!) | Исправить `https://www.simkin.ru` → `301` сразу на `https://simkin.ru/` за один шаг. |
| **Яндекс.Метрика** | Счётчик **`66824914`** (`clickmap`, `trackLinks`, `accurateTrackBounce`, `webvisor` включены). Цели (`reachGoal`) в коде не прописаны (`data-goal=""`). | Перенести счётчик **`66824914`** без изменений + добавить цели на отправку новых форм и переходы в мессенджеры. |
| **Яндекс.Вебмастер** | `<meta name="yandex-verification" content="77f9a9d9dd767b26">` | **Обязательно сохранить** этот мета-тег в `<head>` новой темы WP, чтобы не слетели права в Вебмастере. |
| **Зарубежные виджеты (152-ФЗ)** | Подключён **`GetButton.io`** (`static.getbutton.io`, WhatsApp `+7 (921) 956-64-47`). | **Удалить** при переезде (трансграничный трекер). |
| **Юридические страницы** | `/politika` и `/soglashenie` — старые тексты на **ООО «Доктор Симкин»**.<br>`/politika-konfidenczialnosti`, `/soglasie-na-obrabotku-personalnyix-dannyix`, `/politika-ispolzovaniya-fajlov-kuki-(cookie)` — **пустые страницы** (`<div class="textcontent"></div>`). | Загрузить 4 новых документа на **ИП Симкин Дмитрий Борисович**, прописать ссылки в подвале, формах и cookie-плашке, настроить 301 со старых URL. |
| **Станица `/404`** | Отдаёт **HTTP 200** вместо 404! | В WordPress отдавать честный HTTP `404` с шаблоном `404.php` и `noindex, follow`. |
| **Скачиваемые PDF на текущем сайте** | `/assets/templates/file/prog_ergonomika_ofisa.pdf`<br>`/assets/templates/file/prog_ergonomika_prom.pdf`<br>`/assets/templates/img/otzivi/др Симкин благодарственное письмо.pdf` | При необходимости сохранить копии файлов перед отключением MODX. |
| **Текущие цены авторских изделий (для справки)** | «Ночная Симфония» (`S`, `M`, `L`): `6700 ₽` (старая `7500 ₽`)<br>Детская 2–5 лет: `3450 ₽`, 7–11 лет: `4700 ₽`<br>Наволочка трикотажная: `405 ₽` (старая `450 ₽`)<br>Поясничная «Универсал»: `3200 ₽` (старая `3510 ₽`)<br>Поясничная «Мини»: `2600 ₽` (старая `3090 ₽`) | По договорённости ([legal-and-tech-notes.md](legal-and-tech-notes.md)) на старте нового сайта поля цен в админке WP остаются пустыми и скрытыми. |
| **Контакты на старом сайте** | `8 (800) 444-59-64`, `8 (812) 606-10-00`, `ergosalon@gmail.com`, БЦ «Смолячкова 12» | На новом сайте используются утверждённые актуальные контакты и `mail@simkin.ru` (без `gmail.com` для чистоты 152-ФЗ). |

## 2. Сводка по всем обнаруженным URL текущего `simkin.ru`

- Всего найдено уникальных URL: **135** (95 из `sitemap.xml` + 40 из внутренних ссылок).
- Отдают HTTP `200`: **119**.
- Уже отдают HTTP `404` (но числятся в старом `sitemap.xml`): **16**.

### Особо важные SEO-URL (остаются без изменений — код `200`)
1. `/` — Главная
2. `/ortopedicheskaya-podushka-nochnaya-simfoniya` — Ортопедическая подушка «Ночная Симфония»
3. `/stati/kak-vyibrat-ortopedicheskuyu-podushku` — Статья «Как выбрать ортопедическую подушку»
4. `/reshenie-vozmozhnyix-problem` — Статья «Решение возможных проблем...»

> [!IMPORTANT]
> Обратите внимание на **завершающий слеш (`/`)** в WordPress: по умолчанию WP добавляет `/` ко всем страницам (`/kontakty/`). Для трёх сохранённых SEO-URL без слеша выше нужно либо настроить точный роутинг без принудительного редиректа в WP (через `redirect_canonical` filter), либо осознанно сделать один 301 со слешем — но лучше сохранить их ровно так, как указано в `canonical` в `design/`.

## 3. Полная таблица всех 135 URL и карта решений (Сохранить / 301 / 410)

Перед финальным запуском рекомендуется сверить 50+ карточек сторонних товаров старого каталога с отчётом **Яндекс.Вебмастер → Страницы в поиске / Внешние ссылки**: если на конкретную карточку идёт органический трафик или внешние ссылки — ставим **301** на указанный целевой раздел; если трафика и ссылок нет — отдаём **410 Gone**, чтобы не копить мягкие 404.

| Старый URL | Код сейчас | В sitemap | Текущий H1 | Решение | Новый URL | Комментарий |
|---|:---:|:---:|---|---|---|---|
| `/` | 200 | Да | Дмитрий Симкин | **Сохранить (200)** | `/` | Главная страница |
| `/404` | 200 | Нет |  | **404** | `—` | Служебная страница 404 (сейчас ошибочно отдаёт HTTP 200!) |
| `/basket` | 200 | Да | Корзина товаров | **410 / 404** | `—` | Старая корзина MODX (без магазина на 1-м этапе) |
| `/catalog/` | 200 | Да | Каталог эргономических товаров | **301** | `/ergonomichnye-resheniya/` | Главный каталог → Эргономичные решения |
| `/derzhatel-dlya-bumag-fellowes-3v1` | 200 | Да | Держатель для бумаг Fellowes 3в1 | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/derzhatel-dlya-bumag-i-papok-euro-0085` | 200 | Да | Держатель для бумаг и папок Euro 0085 | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/detskaya-ortopedicheskaya-podushka-nochnaya-simfoniya-ot-2-do-5-let` | 200 | Да | Детская ортопедическая подушка Ночная Симфония (от 2 до 5 лет) | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Детская версия «Ночной Симфонии» |
| `/detskaya-ortopedicheskaya-podushka-nochnaya-simfoniya-ot-7-do-11-let` | 200 | Да | Детская ортопедическая подушка Ночная Симфония (от 7 до 11 лет) | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Детская версия «Ночной Симфонии» |
| `/detskie-kresla/` | 200 | Да | Детские кресла | **301** | `/ergonomichnye-resheniya/` | Детские кресла → Эргономичные решения |
| `/detskoe-kreslo-berry-africa` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/detskoe-kreslo-scool-loshadki` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/dlya-zdorovya-nog/` | 200 | Нет | Ортопедические изделия для здоровья ног | **301** | `/ergonomichnye-resheniya/` | Для здоровья ног → Эргономичные решения |
| `/dlya-zdorovya-pozvonochnika/` | 200 | Да | Ортопедические изделия для здоровья позвоночника | **301** | `/avtorskie-razrabotki/` | Для здоровья позвоночника → Авторские разработки |
| `/dopolnitelnyie-aksessuaryi/` | 200 | Да | Дополнительные аксессуары | **301** | `/ergonomichnye-resheniya/` | Доп. аксессуары → Эргономичные решения |
| `/download` | 200 | Да | Скачать программу тренинга | **301** | `/korporativnaya-programma/` | Страница скачивания программ тренингов (PDF архивированы) |
| `/ergonomichnaya-kompyuternaya-myishka-1` | 200 | Да | Эргономичная компьютерная мышка №1 | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/ergonomichnaya-kompyuternaya-myishka-2` | 200 | Да | Эргономичная компьютерная мышка №2 | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/ergonomichnaya-rastushhaya-parta-demi` | 200 | Да | Эргономичная "растущая" парта Дэми | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Карточка стороннего товара (стол/парта) |
| `/ergonomichnoe-ofisnoe-kreslo-metta-y-3de-b2-10d` | 200 | Нет | Эргономичное офисное кресло METTA Y 3DE B2-10D | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/ergonomika-ofisa` | 200 | Да | Тренинг "Эргономика офиса" | **301** | `/ofisnaya-ergonomika/` | Тренинг «Эргономика офиса» → Офисная эргономика |
| `/faq` | 200 | Да | FAQ | **301** | `/ergonomika-dlya-sebya/` | FAQ → Эргономика для себя (или /stati-po-ergonomike/) |
| `/index` | 200 | Нет | Дмитрий Симкин | **301** | `/` | Дубль главной |
| `/klassicheskij-stul-sedlo-(bez-spinki)` | 200 | Да | Классический стул-седло (без спинки) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kolennyij-stul-balance-balans` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kompyuternye-myishki-i-klaviatury/` | 200 | Да | Компьютерные мышки и клавиатуры | **301** | `/ergonomichnye-resheniya/` | Мышки и клавиатуры → Эргономичные решения |
| `/kompyuternyie-aksessuary/` | 200 | Да | Компьютерные аксессуары | **301** | `/ergonomichnye-resheniya/` | Компьютерные аксессуары → Эргономичные решения |
| `/kontakty` | 200 | Да | Контакты | **301** | `/kontakty/` | Контакты |
| `/korrektoryi-osanki/` | 200 | Нет | Корректоры осанки | **301** | `/ergonomichnye-resheniya/` | Корректоры осанки → Эргономичные решения |
| `/korrektoryi-osanki/kopiya-podushka-dlya-sidenya` | 200 | Нет | Подушка для сиденья | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/korrektoryi-osanki/korrektor-osanki-dlya-podrostkov-i-vzroslyix-trives` | 200 | Нет | Корректор осанки для подростков и взрослых Тривес | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/korrektoryi-osanki/korrektor-osanki-elektronnyij-ksiomi` | 200 | Нет | Корректор осанки электронный | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/korrektoryi-osanki/korrektor-osanki-podrostkovyij` | 200 | Нет | Корректор осанки подростковый | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/korsetyi-i-bandazhi` | 200 | Нет | Корсеты и бандажи | **301** | `/ergonomichnye-resheniya/` | Корсеты и бандажи → Эргономичные решения |
| `/korsetyi-i-bandazhi/vorotnik-shancza` | 200 | Нет | Воротник Шанца | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kresla/` | 200 | Да | Кресла эргономические | **301** | `/ergonomichnye-resheniya/` | Категория кресел → Эргономичные решения |
| `/kreslo-chairman-spinelly-setka/poliester-chernyij` | 200 | Нет | Кресло Chairman SPINELLY | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-detskoe-open-art-junior` | 200 | Да | Кресло детское OPEN ART JUNIOR | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-dlya-otdyixa-alnes-a-alu` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kreslo-kinnarps-5000` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kreslo-ofisnoe-eccon-plus-sinyaya-setka/tkan-sinyaya` | 200 | Нет | Кресло офисное Eccon Plus | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-samurai-b2-11d-infinity` | 200 | Нет | Кресло офисное МЕТТА Samurai B2-11D - Infinity (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-samurai-l1-3k-infinity-(samuraj)` | 200 | Нет | Кресло офисное МЕТТА Samurai L1-3K - Infinity (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-samurai-l2-16d-ts-infinity-(samuraj)` | 200 | Нет | Кресло офисное МЕТТА Samurai L2 16D TS Infinity (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-samurai-l2-6d-tsinfinity-(samuraj)` | 200 | Нет | Кресло офисное МЕТТА Samurai L2-6D - TS+Infinity (Самурай) - инновационное офисное кресло | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-samurai-l2-9d-ts-(samuraj)` | 200 | Нет | Кресло офисное МЕТТА Samurai L2-9D - TS (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-sit-10-b2-187d-extra-(gejmerskoe)` | 200 | Нет | Кресло офисное МЕТТА Sit 10 B2-187D - Extra (геймерское) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-y-3de-b2-14d-ym93-infinity-(joga)` | 200 | Нет | Кресло офисное МЕТТА Y 3DE B2 14D YM93 Infinity (Йога) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-metta-y-4df-b2-12d-velyur` | 200 | Нет | Кресло офисное METTA Y 4DF B2-12D Велюр | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-open-x-chernaya-setka/temno-seryij` | 200 | Нет | Кресло OPEN X | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-samurai-k-1.04-(newleather)` | 200 | Нет | Кресло Samurai K-1.04 (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-samurai-k-2.04-infinity-easy-clean-(mpes)-(samuraj)` | 200 | Нет | Кресло офисное Samurai K-2.04 (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-ofisnoe-samurai-m3-11d-infinity-dlya-podrostkov-(samuraj)` | 200 | Нет | Кресло офисное МЕТТА Samurai M3 11D Infinity для подростков (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-samurai-comfort-s` | 200 | Нет | Кресло Samurai Comfort S (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-samurai-comfort-s-infinity-easy-clean-(samuraj)` | 200 | Нет | Кресло Samurai Comfort S Infinity Easy Clean (Самурай) | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kreslo-sceleton-s-dinamicheskoj-spinkoj` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kreslo-support-s-somo` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kronshtejn-dlya-monitora-kondator-438-lc10` | 200 | Да | Кронштейн для монитора KONDATOR 438-LC10 | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kronshtejn-dlya-noutbuka,-monitora-kondator-438-911n-sharnirnyij` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/kronshtejn-nb-100-dlya-monitorov-13-32-dyujmov` | 200 | Да | Кронштейн NB 100 для мониторов 13-32 дюймов | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kronshtejn-nb-80-dlya-monitorov-13-27-dyujmov` | 200 | Да | Кронштейн NB 80 для мониторов 13-27 дюймов | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/kronshtejny-dlya-monitorov/` | 200 | Да | Кронштейны для мониторов | **301** | `/ergonomichnye-resheniya/` | Кронштейны для мониторов → Эргономичные решения |
| `/matras-ortopedicheskij-galateya` | 200 | Нет | Матрас ортопедический премиум класса ГАЛАТЕЯ | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/matras-ortopedicheskij-grejs` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/matras-ortopedicheskij-saturn` | 200 | Нет | Матрас ортопедический премиум класса Сатурн | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/matrasy-dlya-vzroslyx/` | 200 | Нет | Матрасы для взрослых | **301** | `/ergonomichnye-resheniya/` | Матрасы → Эргономичные решения |
| `/navolochka-dlya-valika-sedmoe-nebo` | 200 | Да | Наволочка (чехол) для валика "Седьмое небо" | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/navolochka-trikotazhnaya-dlya-podushki-nochnaya-simfoniya` | 200 | Да | Наволочка трикотажная для подушки "Ночная Симфония" | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Наволочка к «Ночной Симфонии» |
| `/navolochki-i-chexly/` | 200 | Да | Наволочки и чехлы | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Категория наволочек и чехлов |
| `/nazvanie-tovara` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/ofisnoe-kreslo-younico` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/ofisnye-kresla/` | 200 | Да | Офисные кресла | **301** | `/ofisnaya-ergonomika/podbor-mebeli-i-oborudovaniya/` | Офисные кресла → Подбор мебели и оборудования |
| `/ofisnye-stoly/` | 200 | Да | Офисные столы | **301** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Категория офисных столов |
| `/ortopedicheskaya-anatomicheskaya-podushka-dlya-mladenczev` | 200 | Да | Ортопедическая (анатомическая) подушка для младенцев | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/ortopedicheskaya-podushka-nochnaya-simfoniya` | 200 | Да | Ортопедическая подушка Ночная Симфония | **Сохранить (200)** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | SEO-URL сохранён в design/ortopedicheskaya-podushka.html (canonical) |
| `/ortopedicheskie-izdeliya/` | 200 | Да | Ортопедические изделия | **301** | `/avtorskie-razrabotki/` | Категория ортопедических изделий → Авторские разработки |
| `/otzyiv-sanofi-aventis` | 404 | Да |  | **301** | `/ergonomika-dlya-kompaniy/` | Битая ссылка в sitemap → Эргономика для компаний |
| `/otzyivyi/` | 200 | Нет | Отзывы | **301** | `/ergonomika-dlya-kompaniy/` | Раздел отзывов → Эргономика для компаний |
| `/otzyivyi/otzyiv-gazprom-pererabotka` | 200 | Нет | Отзыв от ООО "Газпром переработка" | **301** | `/ergonomika-dlya-kompaniy/` | Отзыв Газпром Переработка → Эргономика для компаний |
| `/otzyivyi/otzyiv-sanofi-aventis` | 200 | Нет | Отзыв Sanofi Aventis | **301** | `/ergonomika-dlya-kompaniy/` | Отзыв Sanofi → Эргономика для компаний |
| `/palki-dlya-skandinavskoj-xodbyi` | 200 | Да | Палки для скандинавской ходьбы регулируемые по высоте | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/podstavka-dlya-knig-na-partu-ili-stol` | 200 | Нет | Подставка для книг на парту или стол | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Карточка стороннего товара (подставка/столик для ноутбука) |
| `/podstavka-dlya-noutbuka-do-17-dyujmov-lingchen` | 200 | Да | Подставка для ноутбука до 17 дюймов lingchen | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Карточка стороннего товара (подставка/столик для ноутбука) |
| `/podstavka-dlya-noutbuka-fellowes-do-17-dyujmov` | 200 | Да | Подставка для ноутбука Fellowes до 17 дюймов | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Карточка стороннего товара (подставка/столик для ноутбука) |
| `/podstavka-dlya-noutbuka-go-riser-do-17-dyujmov` | 200 | Да | Подставка для ноутбука Go Riser до 17 дюймов | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Карточка стороннего товара (подставка/столик для ноутбука) |
| `/podstavki-derzhateli/` | 200 | Да | Подставки / Держатели | **301** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Категория подставок и держателей |
| `/podushka-vorotnik-antistress` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/podushka-vorotnik-lechebnaya-naduvnaya` | 200 | Да | Подушка-воротник лечебная надувная | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/podushka-vorotnik-s-effektom-pamyati` | 200 | Да | Подушка-воротник с эффектом памяти Рогалик | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/podushka-vorotnik-s-effektom-pamyati-u-obraznaya` | 200 | Да | Подушка-воротник с эффектом памяти U-образная | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/podushki-dlya-detej/` | 200 | Да | Подушки для детей | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Категория подушек для детей |
| `/podushki-dlya-puteshestvij/` | 200 | Да | Подушки для путешествий | **301** | `/ergonomichnye-resheniya/` | Подушки для путешествий → Эргономичные решения |
| `/podushki-dlya-vzroslyix/` | 200 | Да | Подушки для взрослых | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Категория подушек для взрослых |
| `/podushki-pod-spinu/` | 200 | Нет | Подушки под спину | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Категория поясничных подушек |
| `/podushki-pod-spinu/podderzhivayushhaya-podushka-dlya-poyasniczyi` | 200 | Да | Поддерживающая подушка для поясницы | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Поддерживающая подушка для поясницы |
| `/podushki-pod-spinu/podushka-dlya-sidenya` | 200 | Да | Подушка для сиденья | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Подушка для сиденья |
| `/podushki-pod-spinu/podushka-pod-spinu-mini` | 200 | Да | Подушка под спину "Мини" | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Поясничная подушка «Мини» |
| `/podushki-pod-spinu/podushka-pod-spinu-universal` | 200 | Да | Подушка под спину "Универсал" | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Поясничная подушка «Универсал» |
| `/podushki-pod-spinu/poyasnichnaya-podushka-dlya-kresla` | 200 | Да | Поясничная подушка для кресла | **301** | `/avtorskie-razrabotki/poyasnichnye-podushki/` | Поясничная подушка для кресла |
| `/politika` | 200 | Да | Политика обработки персональных данных | **301** | `/politika-konfidenczialnosti/` | Сведение дублей политики (уточнить итоговый slug новых 4 док.) |
| `/politika-ispolzovaniya-fajlov-kuki-(cookie)` | 200 | Нет |  | **301** | `/politika-cookie/` | Убрать скобки из URL, разместить новый текст cookie-политики |
| `/politika-konfidenczialnosti` | 200 | Нет |  | **301** | `/politika-konfidenczialnosti/` | Добавить завершающий слеш / разместить новый текст (сейчас пустая) |
| `/promyishlennaya-ergonomika` | 200 | Да | Тренинг "Промышленная эргономика" | **301** | `/promyshlennaya-ergonomika/` | Исправление транслитерации URL |
| `/reguliruemyij-po-vyisote-i-naklonu-stol` | 200 | Нет | Регулируемый по высоте и наклону стол | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Карточка стороннего товара (стол/парта) |
| `/reguliruemyij-po-vyisote-stol-chyorno-belyij` | 200 | Да | Регулируемый по высоте стол (чёрно-белый) | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Карточка стороннего товара (стол/парта) |
| `/reshenie-vozmozhnyix-problem` | 200 | Да | Решение возможных проблем с использованием ортопедической подушки «Ночная Симфония» | **Сохранить (200)** | `/reshenie-vozmozhnyix-problem` | SEO-URL сохранён в design/reshenie-vozmozhnyix-problem.html (canonical) |
| `/search` | 200 | Нет | Результаты поиска | **404 / штатный поиск WP** | `—` | Служебная страница поиска |
| `/soglashenie` | 200 | Да | Лицензионное соглашение с пользователем сайта | **301** | `/soglashenie/` | Обновить на ИП Симкин или закрыть 410, если не входит в 4 новых док. |
| `/soglasie-na-obrabotku-personalnyix-dannyix` | 200 | Нет |  | **301** | `/soglasie-na-obrabotku-personalnyix-dannyix/` | Разместить новый текст согласия (сейчас пустая) |
| `/sportivnye-tovary/` | 200 | Да | Спортивные товары | **301** | `/ergonomichnye-resheniya/` | Спортивные товары → Эргономичные решения |
| `/stati/` | 200 | Да | Статьи | **301** | `/stati-po-ergonomike/` | Раздел статей |
| `/stati/chto-takoe-ergonomika` | 200 | Да | Что такое эргономика? | **301** | `/stati-po-ergonomike/chto-takoe-ergonomika/` | Статья перенесена в новый раздел |
| `/stati/ergonomika-i-zdorove` | 200 | Да | Эргономика и здоровье | **301** | `/stati-po-ergonomike/` | Старая статья (при наличии трафика — перенести текст в блог WP) |
| `/stati/issledovaniya-po-ergonomike` | 200 | Да | Исследования по эргономике | **301** | `/stati-po-ergonomike/issledovanie-rgpu-2002/` | На старом URL — исследование РГПУ им. А. И. Герцена |
| `/stati/kak-vyibrat-ortopedicheskuyu-podushku` | 200 | Да | Как выбрать ортопедическую подушку? | **Сохранить (200)** | `/stati/kak-vyibrat-ortopedicheskuyu-podushku` | SEO-URL сохранён в design/kak-vyibrat-ortopedicheskuyu-podushku.html (canonical) |
| `/stati/osteoxondroz-mifyi-i-pravda` | 200 | Да | Остеохондроз: мифы и правда | **301** | `/stati-po-ergonomike/` | Старая статья (при наличии трафика — перенести текст в блог WP) |
| `/stati/voprosy` | 200 | Да | Вопросы | **301** | `/stati-po-ergonomike/` | Старая статья «Вопросы» → раздел статей |
| `/stati/vozmozhnosti-ergonomiki` | 200 | Да | Возможности эргономики | **301** | `/stati-po-ergonomike/` | Старая статья (при наличии трафика — перенести текст в блог WP) |
| `/stolik-dlya-noutbuka-transformer` | 200 | Да | Столик подставка для ноутбука трансформер | **410 (или 301 при трафике)** | `/avtorskie-razrabotki/podstavka-dlya-noutbuka/` | Карточка стороннего товара (подставка/столик для ноутбука) |
| `/stoly-party-dlya-shkolnikov/` | 200 | Да | Столы, парты для школьников | **301** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Категория столов/парт для школьников |
| `/stoly/` | 200 | Да | Столы эргономичные | **301** | `/avtorskie-razrabotki/ergonomichnyy-stol/` | Категория эргономичных столов |
| `/stul-demi` | 200 | Да | Стул ДЭМИ | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/stul-sedlo-s-modernizirovannoj-formoj-sidenya` | 200 | Да | Стул-седло с модернизированной формой сиденья | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/stul-sedlo-so-spinkoj` | 200 | Да | Стул-седло со спинкой | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/stul-svopper-(swopper-)-standart` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/stul-svopper-(swoppster)-detskij` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/tovary-dlya-detej/` | 404 | Да |  | **410 / 404 (уже битая)** | `—` | Уже отдаёт 404 на текущем сайте (ошибочно была в sitemap.xml) |
| `/tovary-dlya-sna/` | 200 | Да | Товары для сна | **301** | `/ortopedicheskaya-podushka-nochnaya-simfoniya` | Категория товаров для сна |
| `/tovaryi-dlya-pozhilyx/` | 200 | Да | Товары для пожилых | **301** | `/ergonomichnye-resheniya/` | Товары для пожилых → Эргономичные решения |
| `/tovaryi-dlya-ucheby/` | 200 | Да | Товары для учебы | **301** | `/ergonomichnye-resheniya/` | Товары для учёбы → Эргономичные решения |
| `/treningi-po-ergonomike/` | 200 | Да | Тренинги по эргономике | **301** | `/ergonomika-dlya-kompaniy/` | Раздел тренингов → Эргономика для компаний |
| `/valik-ovalnyij-sedmoe-nebo-eksklyuziv` | 200 | Да | Валик овальный "Седьмое Небо" Эксклюзив | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/valik-ovalnyij-sedmoe-neboklassik` | 200 | Да | Валик овальный "Седьмое Небо" Классик | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/valik-poluovalnyij-sedmoe-nebo-eksklyuziv` | 200 | Да | Валик полукруглый "Седьмое Небо" Эксклюзив | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/valik-poluovalnyij-sedmoe-nebo-klassik` | 200 | Да | Валик полукруглый "Седьмое Небо" Классик | **410 (или 301 при трафике)** | `/ergonomichnye-resheniya/` | Карточка стороннего товара старого каталога |
| `/valiki/` | 200 | Да | Валики | **301** | `/ergonomichnye-resheniya/` | Валики → Эргономичные решения |

## 4. Готовые правила 301-редиректов (`.htaccess` для Apache / Timeweb)

Ниже — базовый блок редиректов для всех ключевых страниц, разделов, статей, отзывов, авторских изделий и категорий (вставляется **до** стандартного блока `# BEGIN WordPress`):

```apache
RewriteEngine On

# 1. Зеркала: http и www -> https://simkin.ru за один шаг (с защитой Let's Encrypt)
RewriteCond %{REQUEST_URI} !^/\.well-known/acme-challenge/
RewriteCond %{HTTP_HOST} ^www\.simkin\.ru$ [NC,OR]
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP:X-Forwarded-Proto} =http [NC]
RewriteRule ^(.*)$ https://simkin.ru/$1 [R=301,L]

# 2. Обязательные 301-редиректы разделов, страниц, статей и авторских изделий
RewriteRule ^catalog/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^detskaya-ortopedicheskaya-podushka-nochnaya-simfoniya-ot-2-do-5-let/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^detskaya-ortopedicheskaya-podushka-nochnaya-simfoniya-ot-7-do-11-let/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^detskie-kresla/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^dlya-zdorovya-nog/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^dlya-zdorovya-pozvonochnika/?$ /avtorskie-razrabotki/ [R=301,L]
RewriteRule ^dopolnitelnyie-aksessuaryi/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^download/?$ /korporativnaya-programma/ [R=301,L]
RewriteRule ^ergonomika-ofisa/?$ /ofisnaya-ergonomika/ [R=301,L]
RewriteRule ^faq/?$ /ergonomika-dlya-sebya/ [R=301,L]
RewriteRule ^index/?$ / [R=301,L]
RewriteRule ^kompyuternye-myishki-i-klaviatury/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^kompyuternyie-aksessuary/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^kontakty$ /kontakty/ [R=301,L]
RewriteRule ^korrektoryi-osanki/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^korsetyi-i-bandazhi/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^kresla/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^kronshtejny-dlya-monitorov/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^matrasy-dlya-vzroslyx/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^navolochka-trikotazhnaya-dlya-podushki-nochnaya-simfoniya/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^navolochki-i-chexly/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^ofisnye-kresla/?$ /ofisnaya-ergonomika/podbor-mebeli-i-oborudovaniya/ [R=301,L]
RewriteRule ^ofisnye-stoly/?$ /avtorskie-razrabotki/ergonomichnyy-stol/ [R=301,L]
RewriteRule ^ortopedicheskie-izdeliya/?$ /avtorskie-razrabotki/ [R=301,L]
RewriteRule ^otzyiv-sanofi-aventis/?$ /ergonomika-dlya-kompaniy/ [R=301,L]
RewriteRule ^otzyivyi/?$ /ergonomika-dlya-kompaniy/ [R=301,L]
RewriteRule ^otzyivyi/otzyiv-gazprom-pererabotka/?$ /ergonomika-dlya-kompaniy/ [R=301,L]
RewriteRule ^otzyivyi/otzyiv-sanofi-aventis/?$ /ergonomika-dlya-kompaniy/ [R=301,L]
RewriteRule ^podstavki-derzhateli/?$ /avtorskie-razrabotki/podstavka-dlya-noutbuka/ [R=301,L]
RewriteRule ^podushki-dlya-detej/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^podushki-dlya-puteshestvij/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^podushki-dlya-vzroslyix/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^podushki-pod-spinu/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^podushki-pod-spinu/podderzhivayushhaya-podushka-dlya-poyasniczyi/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^podushki-pod-spinu/podushka-dlya-sidenya/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^podushki-pod-spinu/podushka-pod-spinu-mini/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^podushki-pod-spinu/podushka-pod-spinu-universal/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^podushki-pod-spinu/poyasnichnaya-podushka-dlya-kresla/?$ /avtorskie-razrabotki/poyasnichnye-podushki/ [R=301,L]
RewriteRule ^politika/?$ /politika-konfidenczialnosti/ [R=301,L]
RewriteRule ^politika-ispolzovaniya-fajlov-kuki-\(cookie\)/?$ /politika-cookie/ [R=301,L]
RewriteRule ^politika-konfidenczialnosti$ /politika-konfidenczialnosti/ [R=301,L]
RewriteRule ^promyishlennaya-ergonomika/?$ /promyshlennaya-ergonomika/ [R=301,L]
RewriteRule ^soglashenie$ /soglashenie/ [R=301,L]
RewriteRule ^soglasie-na-obrabotku-personalnyix-dannyix$ /soglasie-na-obrabotku-personalnyix-dannyix/ [R=301,L]
RewriteRule ^sportivnye-tovary/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^stati/?$ /stati-po-ergonomike/ [R=301,L]
RewriteRule ^stati/chto-takoe-ergonomika/?$ /stati-po-ergonomike/chto-takoe-ergonomika/ [R=301,L]
RewriteRule ^stati/ergonomika-i-zdorove/?$ /stati-po-ergonomike/ [R=301,L]
RewriteRule ^stati/issledovaniya-po-ergonomike/?$ /stati-po-ergonomike/issledovanie-rgpu-2002/ [R=301,L]
RewriteRule ^stati/osteoxondroz-mifyi-i-pravda/?$ /stati-po-ergonomike/ [R=301,L]
RewriteRule ^stati/voprosy/?$ /stati-po-ergonomike/ [R=301,L]
RewriteRule ^stati/vozmozhnosti-ergonomiki/?$ /stati-po-ergonomike/ [R=301,L]
RewriteRule ^stoly-party-dlya-shkolnikov/?$ /avtorskie-razrabotki/ergonomichnyy-stol/ [R=301,L]
RewriteRule ^stoly/?$ /avtorskie-razrabotki/ergonomichnyy-stol/ [R=301,L]
RewriteRule ^tovary-dlya-sna/?$ /ortopedicheskaya-podushka-nochnaya-simfoniya [R=301,L]
RewriteRule ^tovaryi-dlya-pozhilyx/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^tovaryi-dlya-ucheby/?$ /ergonomichnye-resheniya/ [R=301,L]
RewriteRule ^treningi-po-ergonomike/?$ /ergonomika-dlya-kompaniy/ [R=301,L]
RewriteRule ^valiki/?$ /ergonomichnye-resheniya/ [R=301,L]

# 3. 410 Gone для старой корзины MODX
RewriteRule ^basket/?$ - [G,L]

# 4. Gzip-сжатие
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>

# 5. Долгосрочное кэширование статики (PageSpeed)
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/svg+xml "access plus 1 year"
ExpiresByType image/x-icon "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
ExpiresByType text/javascript "access plus 1 month"
</IfModule>

<IfModule mod_headers.c>
<FilesMatch "\.(?:webp|jpe?g|png|svg|ico|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.(?:css|js)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
</IfModule>
```

## 5. Готовые конфигурации для запуска WordPress (`robots.txt`, `functions.php`, Метрика)

### Чистый `/robots.txt` (без старых правил MODX)
```txt
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: /wp-login.php
Disallow: /spasibo/
Disallow: /*?s=
Disallow: /*?utm_
Disallow: /*?yclid=
Disallow: /*?etext=

Sitemap: https://simkin.ru/sitemap.xml
```

### Очистка WordPress для PageSpeed и SEO (`functions.php`)
```php
// 1. Убираем лишние теги и скрипты из <head>
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wp_shortlink_wp_head');
remove_action('wp_head', 'rest_output_link_wp_head');
remove_action('wp_head', 'wp_oembed_add_discovery_links');
remove_action('wp_head', 'feed_links', 2);
remove_action('wp_head', 'feed_links_extra', 3);

// 2. Отключаем стандартный wp-sitemap.xml (чтобы не светить архивы авторов)
add_filter('wp_sitemaps_enabled', '__return_false');

// 3. Отключаем неиспользуемые стили Gutenberg на фронтенде
add_action('wp_enqueue_scripts', function () {
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
    wp_dequeue_style('classic-theme-styles');
}, 20);

// 4. Отдаём 404 для архивов авторов, поиска и RSS-лент
add_action('template_redirect', function () {
    if (is_admin()) return;
    if (is_search() || is_author() || is_feed() || isset($_GET['author']) || isset($_GET['s'])) {
        global $wp_query;
        if ($wp_query) $wp_query->set_404();
        status_header(404);
        nocache_headers();
        include locate_template('404.php');
        exit;
    }
}, 1);

// 5. Сохраняем 3 старых SEO-URL без принудительного редиректа на завершающий слеш
add_filter('redirect_canonical', function ($redirect_url, $requested_url) {
    $path = parse_url($requested_url, PHP_URL_PATH);
    $keep_no_slash = array(
        '/ortopedicheskaya-podushka-nochnaya-simfoniya',
        '/stati/kak-vyibrat-ortopedicheskuyu-podushku',
        '/reshenie-vozmozhnyix-problem',
    );
    if (in_array($path, $keep_no_slash, true)) {
        return false;
    }
    return $redirect_url;
}, 10, 2);
```

### Яндекс.Метрика `66824914` с защитой от стейджинга
```html
<script>
(function(){
  if (!/(^|\.)simkin\.ru$/i.test(window.location.hostname)) return;
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  ym(66824914, "init", {clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true});
})();
</script>
```
