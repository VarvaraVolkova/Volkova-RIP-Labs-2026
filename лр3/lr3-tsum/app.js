// Собранная версия всех модулей (работает при открытии index.html двойным кликом, без сервера)
(function(){
// ---- data/products.js ----
// Тестовые данные (позже заменяются данными с бекенда)
// Фото: Unsplash (бесплатная лицензия). Если фото не загрузилось, подставляется images/fallback.svg
const photo = (id, w = 1400) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

const promos = [
    {
        id: 'promo-1',
        src: photo('j7_iiWrMs-8', 2000),
        eyebrow: 'Осень — Зима 2026',
        title: 'Пальто и тренчи',
        text: 'Новая коллекция верхней одежды уже в ЦУМ',
        button: 'Смотреть коллекцию',
    },
    {
        id: 'promo-2',
        src: photo('XqwOmPzdIbI', 2000),
        eyebrow: 'Эксклюзивно',
        title: 'Бежевый — цвет сезона',
        text: 'Тренчи, пальто и аксессуары в благородных оттенках',
        button: 'Выбрать образ',
    },
    {
        id: 'promo-3',
        src: photo('uJMLbCTXUyo', 2000),
        eyebrow: 'Акцент сезона',
        title: 'Яркие цвета',
        text: 'Красное пальто как главная вещь гардероба',
        button: 'Подробнее',
    },
];

const brands = ['Max Mara', 'Saint Laurent', 'Balenciaga', 'Burberry', 'Loro Piana', 'Prada', 'Valentino'];

const products = [
    {
        id: 1,
        brand: 'Max Mara',
        title: 'Пальто из шерсти и кашемира',
        price: '189 000 ₽',
        badge: 'New',
        text: 'Классическое пальто прямого кроя из шерсти и кашемира. Двубортная застёжка, широкие лацканы, подкладка из вискозы.',
        images: [photo('THXce_MY8r0', 1000), photo('j7_iiWrMs-8', 1000), photo('uJMLbCTXUyo', 1000)],
        sizes: ['40', '42', '44', '46', '48'],
    },
    {
        id: 2,
        brand: 'Burberry',
        title: 'Тренч бежевый',
        price: '142 000 ₽',
        badge: 'Хит',
        text: 'Легендарный тренч из габардина с поясом и погонами. Водоотталкивающая пропитка, съёмная подкладка.',
        images: [photo('XqwOmPzdIbI', 1000), photo('L0UEzixY27s', 1000), photo('j7_iiWrMs-8', 1000)],
        sizes: ['40', '42', '44', '46'],
    },
    {
        id: 3,
        brand: 'Saint Laurent',
        title: 'Сумка из натуральной кожи',
        price: '240 000 ₽',
        badge: '',
        text: 'Вместительная сумка из телячьей кожи с регулируемым ремнём и золотистой фурнитурой.',
        images: [photo('uCH_6RofkH8', 1000), photo('2bPimrz-Lgo', 1000), photo('5gLGirjCf7Q', 1000), photo('czC2zv1Dy1g', 1000)],
        sizes: ['One size'],
    },
    {
        id: 4,
        brand: 'Balenciaga',
        title: 'Кроссовки белые',
        price: '95 000 ₽',
        badge: 'Limited',
        text: 'Массивные кроссовки на плотной подошве. Верх из кожи и текстиля, лимитированная серия.',
        images: [photo('1NXsoyQaP5M', 1000), photo('NUoPWImmjCU', 1000), photo('jKZ8qO6juik', 1000), photo('QrgRNPSku4c', 1000)],
        sizes: ['38', '39', '40', '41', '42', '43'],
    },
    {
        id: 5,
        brand: 'Valentino',
        title: 'Пальто красное оверсайз',
        price: '215 000 ₽',
        badge: 'New',
        text: 'Пальто свободного кроя насыщенного красного цвета из итальянской шерсти.',
        images: [photo('uJMLbCTXUyo', 1000), photo('THXce_MY8r0', 1000), photo('XqwOmPzdIbI', 1000)],
        sizes: ['40', '42', '44'],
    },
    {
        id: 6,
        brand: 'Loro Piana',
        title: 'Пальто коричневое из кашемира',
        price: '320 000 ₽',
        badge: '',
        text: 'Пальто из 100% кашемира мягкого коричневого оттенка. Ручная работа, Италия.',
        images: [photo('oJoeGnj8OMM', 1000), photo('L0UEzixY27s', 1000), photo('THXce_MY8r0', 1000)],
        sizes: ['42', '44', '46', '48'],
    },
];

// ---- components/header/index.js ----
class HeaderComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return `
            <div class="topbar">Бесплатная доставка по Москве от 30 000 ₽ · Примерка перед покупкой</div>
            <header class="site-header">
                <div class="container">
                    <div class="d-flex justify-content-between align-items-center py-3">
                        <div class="header-tools d-none d-md-block"><span style="margin-left:0">Москва</span></div>
                        <div class="logo" id="header-logo">ЦУМ</div>
                        <div class="header-tools"><span>Поиск</span><span>Избранное</span><span>Корзина</span></div>
                    </div>
                    <nav class="main-nav">
                        <a href="#">Женское</a>
                        <a href="#">Мужское</a>
                        <a href="#">Детям</a>
                        <a href="#">Красота</a>
                        <a href="#">Дом</a>
                        <a href="#">Бренды</a>
                        <a href="#" class="sale">Sale</a>
                    </nav>
                </div>
            </header>
        `;
    }

    addListeners(listener) {
        document.getElementById('header-logo').addEventListener('click', listener);
    }

    render(listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners(listener);
    }
}

// ---- components/footer/index.js ----
class FooterComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return `
            <footer class="site-footer">
                <div class="container">
                    <div class="row">
                        <div class="col-md-4 mb-4">
                            <div class="footer-logo mb-3">ЦУМ</div>
                            <p>Центральный универмаг.<br>Москва, ул. Петровка, 2</p>
                        </div>
                        <div class="col-6 col-md-2 mb-4">
                            <h6>Покупателям</h6>
                            <ul><li>Доставка</li><li>Оплата</li><li>Возврат</li><li>Примерка</li></ul>
                        </div>
                        <div class="col-6 col-md-2 mb-4">
                            <h6>О ЦУМ</h6>
                            <ul><li>История</li><li>Бутики</li><li>Карьера</li><li>Контакты</li></ul>
                        </div>
                        <div class="col-md-4 mb-4">
                            <h6>Клиентская служба</h6>
                            <p>8 (495) 933-00-00<br>Ежедневно с 10:00 до 22:00</p>
                        </div>
                    </div>
                    <hr style="border-color:#333">
                    <div class="small">© 2026 ЦУМ. Учебный проект, лабораторная работа №3.</div>
                </div>
            </footer>
        `;
    }

    render() {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
    }
}

// ---- components/brands/index.js ----
class BrandsComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(brands) {
        const items = brands.map((b) => `<div class="brand">${b}</div>`).join('');
        return `
            <div class="brands">
                <div class="container d-flex flex-wrap justify-content-center">${items}</div>
            </div>
        `;
    }

    render(brands) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(brands));
    }
}

// ---- components/carousel/index.js ----
// Компонент "Карусель" (Bootstrap Carousel) — компонент по варианту
class CarouselComponent {
    constructor(parent, id = 'carousel', extraClass = '') {
        this.parent = parent;
        this.id = id;
        this.extraClass = extraClass;
    }

    getHTML(slides) {
        const indicators = slides.map((_, i) => `
            <button type="button" data-bs-target="#${this.id}" data-bs-slide-to="${i}"
                    class="${i === 0 ? 'active' : ''}" aria-label="Слайд ${i + 1}"></button>
        `).join('');

        const items = slides.map((slide, i) => `
            <div class="carousel-item ${i === 0 ? 'active' : ''}">
                <img src="${slide.src}" alt="${slide.title ?? 'слайд'}"
                     onerror="this.onerror=null;this.src='images/fallback.svg'">
                ${slide.title ? `
                <div class="carousel-caption">
                    <div class="eyebrow">${slide.eyebrow ?? ''}</div>
                    <h2>${slide.title}</h2>
                    <p>${slide.text ?? ''}</p>
                    ${slide.button ? `<button class="btn btn-tsum" type="button">${slide.button}</button>` : ''}
                </div>` : ''}
            </div>
        `).join('');

        return `
            <div id="${this.id}" class="carousel slide carousel-fade ${this.extraClass}" data-bs-ride="carousel">
                <div class="carousel-indicators">${indicators}</div>
                <div class="carousel-inner">${items}</div>
                <button class="carousel-control-prev" type="button" data-bs-target="#${this.id}" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Назад</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#${this.id}" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Вперёд</span>
                </button>
            </div>
        `;
    }

    render(slides, interval = 5000) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(slides));
        // для динамически добавленного элемента запускаем карусель вручную
        const el = document.getElementById(this.id);
        const carousel = new window.bootstrap.Carousel(el, {interval, ride: 'carousel'});
        carousel.cycle();
        return carousel;
    }
}

// ---- components/product-card/index.js ----
class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="p-card" id="card-${data.id}" data-id="${data.id}">
                    <div class="p-img" data-id="${data.id}">
                        <img src="${data.images[0]}" alt="${data.title}" data-id="${data.id}"
                             onerror="this.onerror=null;this.src='images/fallback.svg'">
                        ${data.badge ? `<span class="p-badge">${data.badge}</span>` : ''}
                    </div>
                    <div class="p-brand" data-id="${data.id}">${data.brand}</div>
                    <div class="p-title" data-id="${data.id}">${data.title}</div>
                    <div class="p-price" data-id="${data.id}">${data.price}</div>
                </div>
            </div>
        `;
    }

    addListeners(data, listener) {
        document.getElementById(`card-${data.id}`).addEventListener('click', listener);
    }

    render(data, listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
        this.addListeners(data, listener);
    }
}

// ---- components/back-button/index.js ----
class BackButtonComponent {
    constructor(parent) {
        this.parent = parent;
    }

    addListeners(listener) {
        document.getElementById('back-button').addEventListener('click', listener);
    }

    getHTML() {
        return `<button id="back-button" class="btn-back" type="button">← Назад</button>`;
    }

    render(listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners(listener);
    }
}

// ---- components/product/index.js ----
// Информация о товаре: бренд, название, цена, размеры, описание (аккордеон Bootstrap)
class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        const sizes = data.sizes.map((s) => `<button class="size-btn" type="button">${s}</button>`).join('');
        return `
            <div class="pd-brand">${data.brand}</div>
            <h1 class="pd-title">${data.title}</h1>
            <div class="pd-price">${data.price}</div>

            <div class="mb-2 small text-uppercase" style="letter-spacing:.12em">Размер</div>
            <div id="sizes" class="mb-4">${sizes}</div>

            <button class="btn-dark-tsum w-100 mb-4" id="add-to-cart" type="button">Добавить в корзину</button>

            <div class="accordion" id="product-accordion">
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#acc-1">Описание</button>
                    </h2>
                    <div id="acc-1" class="accordion-collapse collapse show" data-bs-parent="#product-accordion">
                        <div class="accordion-body">${data.text}</div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acc-2">Доставка и возврат</button>
                    </h2>
                    <div id="acc-2" class="accordion-collapse collapse" data-bs-parent="#product-accordion">
                        <div class="accordion-body">Бесплатная доставка по Москве от 30 000 ₽. Возврат в течение 14 дней.</div>
                    </div>
                </div>
            </div>
        `;
    }

    addListeners() {
        const buttons = document.querySelectorAll('.size-btn');
        buttons.forEach((btn) => btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
        }));
        const add = document.getElementById('add-to-cart');
        add.addEventListener('click', () => {
            add.textContent = 'Добавлено ✓';
            setTimeout(() => (add.textContent = 'Добавить в корзину'), 1500);
        });
    }

    render(data) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
        this.addListeners();
    }
}

// ---- pages/product/index.js ----

class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getData() {
        return products.find((item) => String(item.id) === String(this.id));
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    getHTML(data) {
        return `
            <div class="container">
                <div class="crumbs d-flex justify-content-between align-items-center">
                    <div id="back-root"></div>
                    <div><span class="link" id="crumb-home">Главная</span> / ${data.brand} / ${data.title}</div>
                </div>
                <div id="product-page" class="row g-5">
                    <div class="col-md-6">
                        <div id="gallery-root"></div>
                        <div class="thumbs" id="thumbs"></div>
                    </div>
                    <div class="col-md-5 offset-md-1" id="info-root"></div>
                </div>
            </div>
            <div id="footer-root"></div>
        `;
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        window.scrollTo(0, 0);
        const data = this.getData();

        const header = new HeaderComponent(this.parent);
        header.render(this.clickBack.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
        document.getElementById('crumb-home').addEventListener('click', this.clickBack.bind(this));

        const backButton = new BackButtonComponent(document.getElementById('back-root'));
        backButton.render(this.clickBack.bind(this));

        // КАРУСЕЛЬ с фотографиями товара
        const slides = data.images.map((src) => ({src}));
        const carousel = new CarouselComponent(document.getElementById('gallery-root'), 'product-carousel', 'gallery');
        const bsCarousel = carousel.render(slides, 4000);

        // миниатюры, связанные с каруселью
        const thumbs = document.getElementById('thumbs');
        data.images.forEach((src, i) => {
            thumbs.insertAdjacentHTML('beforeend',
                `<img src="${src}" class="${i === 0 ? 'active' : ''}" data-index="${i}" alt="фото ${i + 1}"
                      onerror="this.onerror=null;this.src='images/fallback.svg'">`);
        });
        const thumbEls = thumbs.querySelectorAll('img');
        thumbEls.forEach((img) => img.addEventListener('click', () => bsCarousel.to(Number(img.dataset.index))));
        document.getElementById('product-carousel').addEventListener('slid.bs.carousel', (e) => {
            thumbEls.forEach((t, i) => t.classList.toggle('active', i === e.to));
        });

        const product = new ProductComponent(document.getElementById('info-root'));
        product.render(data);

        const footer = new FooterComponent(document.getElementById('footer-root'));
        footer.render();
    }
}

// ---- pages/main/index.js ----

class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    getHTML() {
        return `
            <div id="hero-root"></div>
            <div id="brands-root"></div>
            <div class="container">
                <h2 class="section-title">Новые поступления</h2>
                <div class="section-sub">Осень — Зима 2026</div>
                <div id="main-page" class="row"></div>
            </div>
            <div class="promo-banner">
                <h3 class="serif">Личный стилист ЦУМ</h3>
                <p class="mb-4">Подберём образ и сопроводим на примерке — бесплатно</p>
                <button class="btn-dark-tsum" type="button">Записаться</button>
            </div>
            <div id="footer-root"></div>
        `;
    }

    getData() {
        return products;
    }

    goHome() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    clickCard(e) {
        const cardId = e.currentTarget.dataset.id;

        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        window.scrollTo(0, 0);

        const header = new HeaderComponent(this.parent);
        header.render(this.goHome.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        // КАРУСЕЛЬ
        const carousel = new CarouselComponent(document.getElementById('hero-root'), 'main-carousel', 'hero');
        carousel.render(promos);

        const brandsBlock = new BrandsComponent(document.getElementById('brands-root'));
        brandsBlock.render(brands);

        this.getData().forEach((item) => {
            const card = new ProductCardComponent(this.pageRoot);
            card.render(item, this.clickCard.bind(this));
        });

        const footer = new FooterComponent(document.getElementById('footer-root'));
        footer.render();
    }
}


if (!window.bootstrap) {
    document.body.insertAdjacentHTML('afterbegin', '<div style="padding:20px;background:#fee;color:#900">Не загрузился Bootstrap. Проверьте интернет или выполните npm install.</div>');
}
const root = document.getElementById('root');
new MainPage(root).render();
})();
