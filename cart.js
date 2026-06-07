// ===== ГЛОБАЛЬНЫЙ МАССИВ ФИЛЬМОВ =====
const products = [
    { id: 1, name: 'Побег из Шоушенка', price: 299, image: 'https://upload.wikimedia.org/wikipedia/ru/b/b7/Shawshank_redemption.jpg', genre: 'drama', link: 'film_shawshank.html' },
    { id: 2, name: 'Начало', price: 349, image: 'https://upload.wikimedia.org/wikipedia/ru/4/4e/Inception_%282010%29_theatrical_poster.jpg', genre: 'scifi', link: 'film_inception.html' },
    { id: 3, name: 'Интерстеллар', price: 349, image: 'https://upload.wikimedia.org/wikipedia/ru/b/bc/Interstellar_film_poster.jpg', genre: 'scifi', link: 'film_interstellar.html' },
    { id: 4, name: 'Джокер', price: 279, image: 'https://upload.wikimedia.org/wikipedia/ru/e/e3/Joker_%282019_film%29_poster.jpg', genre: 'thriller', link: 'film_joker.html' },
    { id: 5, name: 'Матрица', price: 319, image: 'https://upload.wikimedia.org/wikipedia/ru/9/9b/The_Matrix_Poster.jpg', genre: 'scifi', link: 'film_matrix.html' },
    { id: 6, name: 'Форрест Гамп', price: 259, image: 'https://upload.wikimedia.org/wikipedia/ru/6/67/Forrest_Gump_poster.jpg', genre: 'comedy', link: 'film_forrest.html' }
];

let cart = [];

// ===== ПОДСЧЁТ =====
const calculateTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
const calculateTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

// ===== LOCALSTORAGE: СОХРАНЕНИЕ =====
// Корзина — массив объектов, сериализуем в JSON-строку перед сохранением
const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

// ===== LOCALSTORAGE: ЗАГРУЗКА ПРИ СТАРТЕ СТРАНИЦЫ =====
// Читаем строку, разворачиваем в массив через JSON.parse
const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    } else {
        cart = [];
    }
    updateCartDisplay();
};

// ===== КАТАЛОГ =====
const displayProducts = (filteredProducts = products) => {
    const container = document.getElementById('products-container');
    if (!container) return;
    const labels = { drama: 'Драма', scifi: 'Фантастика', thriller: 'Триллер', comedy: 'Комедия' };
    container.innerHTML = '';
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="image-container">
                <a href="${product.link}"><img src="${product.image}" alt="${product.name}"></a>
            </div>
            <a href="${product.link}" class="product-link"><h3>${product.name}</h3></a>
            <span class="genre-badge">${labels[product.genre] || product.genre}</span>
            <p class="price">${product.price} &#8381;</p>
            <button class="add-to-cart" data-id="${product.id}">Добавить в корзину</button>`;
        container.appendChild(card);
    });
    document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', addToCart));
};

// ===== ДОБАВЛЕНИЕ В КОРЗИНУ =====
const addToCart = (event) => {
    const productId = parseInt(event.target.dataset.id);
    const product = products.find(p => p.id === productId);
    if (product) {
        const existing = cart.find(item => item.id === productId);
        if (existing) { existing.quantity += 1; } else { cart.push({ ...product, quantity: 1 }); }
        saveCart(); // обновляем LocalStorage после добавления
        updateCartDisplay();
        alert(`Фильм «${product.name}» добавлен в корзину!`);
    }
};

// ===== ОТОБРАЖЕНИЕ КОРЗИНЫ =====
const updateCartDisplay = () => {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = calculateTotalItems();
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    if (!cartItems || !cartTotal) return;
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Корзина пуста</p>';
        cartTotal.textContent = '0';
    } else {
        cartItems.innerHTML = '';
        cart.forEach((item, index) => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `<span>${item.name} &mdash; ${item.price} &#8381; &times; ${item.quantity}</span>
                <button class="remove-item" data-index="${index}">Удалить</button>`;
            cartItems.appendChild(el);
        });
        cartTotal.textContent = calculateTotal();
        document.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', removeFromCart));
    }
};

// ===== УДАЛЕНИЕ =====
const removeFromCart = (event) => {
    cart.splice(parseInt(event.target.dataset.index), 1);
    saveCart(); // обновляем LocalStorage после удаления
    updateCartDisplay();
};

// ===== ОЧИСТКА =====
const clearCart = () => {
    cart = [];
    saveCart(); // обновляем LocalStorage после очистки
    updateCartDisplay();
};

// ===== ОПЛАТА =====
const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте фильмы перед оплатой.');
    } else {
        alert('Покупка прошла успешно! Спасибо за заказ.');
        clearCart();
        const modal = document.getElementById('cart-modal');
        if (modal) modal.style.display = 'none';
    }
};

// ===== ФИЛЬТРЫ =====
const filterByPrice = () => {
    const min = parseInt(document.getElementById('min-price').value) || 0;
    const max = parseInt(document.getElementById('max-price').value) || Infinity;
    displayProducts(products.filter(p => p.price >= min && p.price <= max));
};

const resetFilter = () => {
    document.getElementById('min-price').value = 0;
    document.getElementById('max-price').value = 1000;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-genre="all"]')?.classList.add('active');
    displayProducts(products);
};

const filterByGenre = (genre) => {
    displayProducts(genre === 'all' ? products : products.filter(p => p.genre === genre));
};

// ===== СТРАНИЦА ФИЛЬМА =====
const initProductPage = () => {
    const h1Text = document.querySelector('h1')?.textContent?.trim();
    if (!h1Text) return;
    const product = products.find(p => h1Text.includes(p.name) || p.name.includes(h1Text));
    if (!product) return;
    let priceEl = document.querySelector('.product-price');
    if (!priceEl) {
        priceEl = document.createElement('div');
        priceEl.className = 'product-price';
        document.querySelector('h1')?.insertAdjacentElement('afterend', priceEl);
    }
    priceEl.innerHTML = `Цена: ${product.price} &#8381;`;
    if (!document.querySelector('.add-to-cart-page')) {
        const btn = document.createElement('button');
        btn.className = 'add-to-cart-page';
        btn.textContent = 'Добавить в корзину';
        btn.dataset.id = product.id;
        priceEl.insertAdjacentElement('afterend', btn);
        btn.addEventListener('click', addToCart);
    }
};

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    loadCart(); // загружаем корзину из LocalStorage при каждом открытии страницы
    if (document.getElementById('products-container')) displayProducts();
    if (document.querySelector('.product-page')) initProductPage();

    document.getElementById('cart-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        const modal = document.getElementById('cart-modal');
        if (modal) { modal.style.display = 'block'; updateCartDisplay(); }
    });
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByGenre(btn.dataset.genre);
        });
    });
    document.getElementById('apply-filter')?.addEventListener('click', filterByPrice);
    document.getElementById('reset-filter')?.addEventListener('click', resetFilter);
    document.getElementById('checkout-btn')?.addEventListener('click', checkout);
    document.getElementById('clear-cart-btn')?.addEventListener('click', () => { clearCart(); alert('Корзина очищена'); });
    document.getElementById('close-cart')?.addEventListener('click', () => {
        document.getElementById('cart-modal').style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('cart-modal');
        if (e.target === modal) modal.style.display = 'none';
    });
});
