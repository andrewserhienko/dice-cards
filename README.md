# Dice & Cards

Навчальний сайт вигаданого магазину та клубу настільних ігор. На ньому можна переглянути каталог, знайти гру за назвою, дізнатися умови доставки, заповнити форму замовлення та переглянути розклад клубу. Сервера в проєкті немає, тому форми лише перевіряють поля й нікуди не надсилають дані.

**Сайт:** https://andrewserhienko.github.io/dice-cards/

## Сторінки

| Файл | Вміст |
| --- | --- |
| `index.html` | Банер, хіти продажу, переваги магазину |
| `catalog.html` | П'ять ігор, набір кубиків, пошук за назвою |
| `delivery.html` | Способи, терміни та вартість доставки, оплата |
| `order.html` | Форма замовлення |
| `club.html` | Розклад, контакти, форма підбору гри |

## Технології

- HTML5 із семантичною розміткою
- CSS зі змінними дизайн-специфікації
- Bootstrap 5.3.3, файли збережено в проєкті
- JavaScript без бібліотек
- Шрифти Merriweather та Inter з Google Fonts
- Git, GitHub, GitHub Pages

## Структура проєкту

```text
dice-cards/
├── index.html
├── catalog.html
├── delivery.html
├── order.html
├── club.html
├── css/
│   ├── bootstrap.min.css
│   ├── variables.css
│   └── style.css
├── js/
│   ├── bootstrap.bundle.min.js
│   └── main.js
├── img/
│   ├── logo.svg
│   ├── og-cover.jpg
│   └── шість зображень товарів (.jpg)
├── favicon.ico
├── sitemap.xml
├── robots.txt
├── README.md
└── .gitignore
```

## Запуск на комп'ютері

```bash
git clone https://github.com/andrewserhienko/dice-cards.git
cd dice-cards
```

Після цього достатньо відкрити `index.html` у браузері. Збирання проєкту не потрібне.

## Автор

Сергієнко Андрій Олександрович, група ПІ-252, НУ «Чернігівська політехніка»
