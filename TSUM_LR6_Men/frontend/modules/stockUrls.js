class StockUrls {
    constructor(baseUrl = globalThis.location?.origin || 'http://localhost:3000') {
        this.baseUrl = baseUrl;
    }
    getStocks(title = '') {
        const query = title.trim() ? '?' + new URLSearchParams({ title: title.trim() }) : '';
        return `${this.baseUrl}/stocks${query}`;
    }
    searchStocks(q = '') {
        const query = q.trim() ? '?' + new URLSearchParams({ q: q.trim() }) : '';
        return `${this.baseUrl}/stocks${query}`;
    }
    getStockById(id) { return `${this.baseUrl}/stocks/${encodeURIComponent(id)}`; }
    createStock() { return `${this.baseUrl}/stocks`; }
    removeStockById(id) { return this.getStockById(id); }
    updateStockById(id) { return this.getStockById(id); }
    image(src) {
        try {
            const url = new URL(src, this.baseUrl + '/');
            if (['http:', 'https:'].includes(url.protocol)) return url.href;
        } catch (_) {}
        return `${this.baseUrl}/assets/gift.svg`;
    }
}
export { StockUrls };
export const stockUrls = new StockUrls();
