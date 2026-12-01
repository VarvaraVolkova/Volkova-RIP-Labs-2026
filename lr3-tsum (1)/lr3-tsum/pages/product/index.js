import {HeaderComponent} from "../../components/header/index.js";
import {FooterComponent} from "../../components/footer/index.js";
import {ProductComponent} from "../../components/product/index.js";
import {BackButtonComponent} from "../../components/back-button/index.js";
import {CarouselComponent} from "../../components/carousel/index.js";
import {MainPage} from "../main/index.js";
import {products} from "../../data/products.js";

export class ProductPage {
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
