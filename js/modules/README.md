# ES modules (постепенный перенос)

Новый код клади сюда как `import` / `export`.

Пока основной рантайм грузится списком из `js/load-order.json` и `<script>` в `index.html`
(чтобы работали `start_game.bat`, Python-сервер и тесты без npm).

Пример модуля: `difficulty-mode.js` — уже подключён через classic-обёртку в systems.
