# УСТАНОВКА RELEASE 8.0

1. Распакуйте `Warhammer_40000_Imperial_Frontier_8.0_NO_ASSETS.zip` в отдельную папку.
2. Для запуска в Windows откройте `start_game.bat`. Python 3 рекомендуется для локального HTTP-сервера.
3. Архив не содержит пользовательские файлы `assets/`. Сохраните свою папку изображений и аудио рядом с `index.html` либо импортируйте её из прежнего каталога.
4. По умолчанию `start_game.bat` и `tools/IMPORT_ASSETS.bat` ищут исходные ресурсы по пути `D:\game\wh40_testvers\assets`. Если папка находится в другом месте, выполните из PowerShell в корне проекта:

   `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\import-user-assets.ps1 -SourcePath "D:\путь\к\assets"`

5. Импортёр копирует только ресурсы, перечисленные в `tools/assets-inventory.json`, и обновляет карту доступности. Отчёт находится в `docs/reports/ASSET_IMPORT_REPORT.txt`.
6. Не распаковывайте архив поверх предыдущей версии. Сначала сделайте резервную копию папки сохранений браузера или экспортируйте архив сохранения из игры.

## Проверка исходников

Для разработческой проверки требуется Node.js. Из корня проекта запустите:

`node tests/run-qa.cjs`

Подробности — в `docs/reports/TEST_RESULTS_RELEASE_8_0.md`. Пропуски медиа-тестов ожидаемы, пока папка `assets/` не восстановлена.
