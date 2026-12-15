// Компонент "Карусель" (Bootstrap Carousel) — компонент по варианту
export class CarouselComponent {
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
