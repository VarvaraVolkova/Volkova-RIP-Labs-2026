export class FooterComponent {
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
