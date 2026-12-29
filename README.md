# Практична робота №3 (Ч.2) — Vue.js додаток

Студентка: **Дронь Аліна**, група **1БС-23б**, спеціальність **125 Кібербезпека**, ВНТУ.

Простий застосунок на Vue 3 + Vite з інформацією про студента. Демонструє компоненти,
props, реактивний стан та директиви `v-for`, `v-if`, `v-on`. Розгортання — через Docker (nginx).

## Структура

```
dron/
├── index.html              # точка входу
├── package.json            # залежності та команди
├── vite.config.js          # налаштування Vite (порт 8080)
├── Dockerfile              # збірка + nginx
├── .dockerignore
├── .gitignore
├── public/favicon.svg
└── src/
    ├── main.js             # ініціалізація Vue
    ├── style.css           # глобальні стилі
    ├── App.vue             # головний компонент
    └── components/
        └── HelloWorld.vue  # дані студента + директиви
```

## Запуск у режимі розробки

```bash
npm install
npm run dev
```
Відкрити у браузері адресу, яку виведе термінал (http://localhost:8080).

## Запуск через Docker

```bash
npm run docker-run     # збирає образ і запускає контейнер на http://localhost:8080
npm run docker-stop    # зупиняє контейнер
```

## Розміщення на GitHub

```bash
git init
git add .
git commit -m "Перший коміт: додано Vue.js додаток"
git branch -M main
git remote add origin <посилання-на-ваш-репозиторій>
git push -u origin main
```
