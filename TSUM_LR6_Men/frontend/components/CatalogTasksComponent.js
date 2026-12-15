import { VariantTasksComponent } from "./VariantTasksComponent.js";
import { countBrandPrefixes, TsumCollection } from '../modules/catalogTasks.js';
import { el } from './dom.js';
export class CatalogTasksComponent {
    constructor(parent, products) { this.parent = parent; this.collection = new TsumCollection(products); }
    render() {
        const section = el('section', undefined, 'homework-panel');
        section.append(el('p', 'TSUM · COLLECTION LAB', 'hw-kicker'), el('h2', 'Инструменты коллекции'), el('p', 'Домашнее задание: работа с брендами и вложенными коллекциями товаров.'));
        const grid = el('div', undefined, 'hw-grid');
        const prefix = el('article', undefined, 'hw-tool');
        prefix.append(el('h3', '2.10 · Префиксы бренда'), el('p', 'Проверка сокращений: какие слова совпадают с началом названия бренда.'));
        const label = el('label', 'Бренд из каталога'); const select = el('select');
        for (const brand of this.collection.getBrands()) { const option = el('option', brand); option.value = brand.toLowerCase().replace(/[^a-z]/g, ''); select.append(option); }
        label.append(select);
        const wordsLabel = el('label', 'Префиксы через пробел'); const input = el('input'); input.value = 'm mv mvst x'; wordsLabel.append(input);
        const result = el('p', '', 'hw-result'); result.setAttribute('role','status');
        const calculate = () => {
            const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
            if (!words.every(word => /^[a-z]+$/.test(word))) { result.textContent = 'Введите только английские буквы и пробелы.'; return; }
            const brand = select.value;
            const matches = words.filter(word => brand.startsWith(word));
            result.textContent = `Совпадений: ${countBrandPrefixes(words, brand)}. ${matches.join(', ') || 'Нет совпадений'}.`;
        };
        const button = el('button', 'Проверить префиксы', 'button'); button.addEventListener('click', calculate);
        select.addEventListener('change', calculate); prefix.append(label, wordsLabel, button, result); calculate();
        const flatten = el('article', undefined, 'hw-tool'); flatten.append(el('h3', '3.3 · Единый каталог'), el('p', 'Объединение вложенных коллекций: категория → бренд → товары.'));
        const nested = this.collection.getNestedProducts();
        const sample = el('pre', JSON.stringify(nested.map(category => category.map(brand => brand.map(product => product.title))), null, 2));
        const flatResult = el('div', '', 'hw-result'); flatResult.setAttribute('role','status');
        const show = el('button', 'Объединить коллекции', 'button'); show.addEventListener('click', () => {
            const products = this.collection.getProductList(); flatResult.replaceChildren(el('strong', `Товаров: ${products.length}`));
            const list = el('ul'); for (const product of products) list.append(el('li', `${product.brand} — ${product.title}`)); flatResult.append(list);
        });
        flatten.append(sample, show, flatResult); grid.append(prefix, flatten); section.append(grid); this.parent.append(section); new VariantTasksComponent(section, this.collection.products).render();
    }
}
