export class ProductCardComponent {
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
