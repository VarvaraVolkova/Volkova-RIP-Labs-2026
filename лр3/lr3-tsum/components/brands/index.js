export class BrandsComponent {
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
