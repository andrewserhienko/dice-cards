// Пошук у каталозі: показує картки, у назві яких є введений текст
const search = document.querySelector('#search');

if (search) {
    const result = document.querySelector('#search-result');
    const groups = document.querySelectorAll('.catalog-group');

    search.addEventListener('input', () => {
        const query = search.value.trim().toLowerCase();
        let found = 0;

        groups.forEach((group) => {
            let foundInGroup = 0;

            group.querySelectorAll('.product').forEach((product) => {
                const matches = product.dataset.title.includes(query);
                product.hidden = !matches;
                foundInGroup += matches ? 1 : 0;
            });

            group.hidden = foundInGroup === 0;
            found += foundInGroup;
        });

        result.textContent = found > 0
            ? `Знайдено товарів: ${found}`
            : 'Нічого не знайдено. Спробуй іншу назву.';
    });
}

// Товар, обраний у каталозі, підставляється у форму замовлення
const orderItem = document.querySelector('#order-item');

if (orderItem) {
    const item = new URLSearchParams(window.location.search).get('item');
    const option = [...orderItem.options].find((element) => element.value === item);

    if (option) {
        option.selected = true;
    }
}

// Сервера немає, тому форма лише перевіряє поля й повідомляє про це
document.querySelectorAll('.site-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        form.querySelector('.form-message').textContent =
            'Форму заповнено правильно. Сайт навчальний, тому дані нікуди не надіслано.';
    });
});
