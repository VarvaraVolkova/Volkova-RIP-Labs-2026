import {HeaderComponent} from "../../components/header/index.js";
import {FooterComponent} from "../../components/footer/index.js";
import {BrandsComponent} from "../../components/brands/index.js";
import {CarouselComponent} from "../../components/carousel/index.js";
import {ProductCardComponent} from "../../components/product-card/index.js";
import {ProductPage} from "../product/index.js";
import {promos, brands, products} from "../../data/products.js";

export class MainPage {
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
