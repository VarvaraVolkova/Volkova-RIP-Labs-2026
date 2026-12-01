// Информация о товаре: бренд, название, цена, размеры, описание (аккордеон Bootstrap)
export class ProductComponent {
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
