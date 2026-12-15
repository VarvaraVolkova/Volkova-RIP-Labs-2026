// 2.10: count words which are prefixes of the selected brand.
export function countBrandPrefixes(words, brand) {
    const normalizedBrand = brand.toLowerCase();
    return words.filter(word => normalizedBrand.startsWith(word.toLowerCase())).length;
}

// 3.3: flatten a product collection of any nesting depth, preserving order.
export function flattenProducts(collection) {
    const pending = [...collection].reverse();
    const products = [];
    // Condition depends on the presence of unprocessed elements, not a counter.
    while (pending.length > 0) {
        const product = pending.pop();
        if (Array.isArray(product)) {
            for (const nestedProduct of [...product].reverse()) pending.push(nestedProduct);
        } else products.push(product);
    }
    return products;
}

export class TsumCollection {
    constructor(products) { this.products = products; }
    getBrands() { return [...new Set(this.products.map(product => product.brand).filter(Boolean))]; }
    getNestedProducts() {
        const groups = new Map();
        for (const product of this.products) {
            const category = product.category || 'Без категории';
            if (!groups.has(category)) groups.set(category, new Map());
            const brands = groups.get(category);
            const brand = product.brand || 'Без бренда';
            if (!brands.has(brand)) brands.set(brand, []);
            brands.get(brand).push(product);
        }
        return [...groups.values()].map(brands => [...brands.values()]);
    }
    getProductList() { return flattenProducts(this.getNestedProducts()); }
}
