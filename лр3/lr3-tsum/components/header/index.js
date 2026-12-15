export class HeaderComponent {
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
