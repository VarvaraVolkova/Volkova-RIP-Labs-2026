import { ProductModelComponent } from '../components/ProductModelComponent.js';
import { ajax } from '../modules/ajax.js';
import { stockUrls } from '../modules/stockUrls.js';
import { ProductCardComponent } from '../components/ProductCardComponent.js';
import { StockFormComponent } from '../components/StockFormComponent.js';
import { el, link, message } from '../components/dom.js';
export class StockPage {
    constructor(parent, id) { this.parent = parent; this.id = id; }
    getData() {
        this.status.textContent = 'Загрузка карточки…';
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (!this.pageRoot.isConnected) return;
            if (status !== 200 || !data) { this.status.textContent = message(data, status); return; }
            this.status.textContent = ''; this.renderData(data);
        });
    }
    dispose() { this.model?.dispose(); }
    renderData(item) {
        this.dispose();
        this.content.replaceChildren();
        new ProductCardComponent(this.content).render(item, true);
        this.model = new ProductModelComponent(this.content);
        this.model.render();
        const editor = el('section', undefined, 'detail-editor');
        editor.append(el('h2', 'Редактировать товар'));
        const del = el('button', 'Удалить карточку', 'secondary danger');
        new StockFormComponent(editor).render(item, (values, done) => {
            const changes = Object.fromEntries(Object.entries(values).filter(([key, value]) => item[key] !== value));
            if (!Object.keys(changes).length) { done('Нет изменений.'); return; }
            del.disabled = true;
            ajax.patch(stockUrls.updateStockById(this.id), changes, (data, status) => {
                if (!this.pageRoot.isConnected) return;
                del.disabled = false;
                if (status !== 200) { done(message(data,status)); return; }
                done(); this.renderData(data); this.status.textContent = 'Изменения сохранены.';
            });
        });
        del.addEventListener('click', () => {
            if (!confirm(`Удалить «${item.title}»?`)) return;
            del.disabled = true;
            const submit = editor.querySelector('button[type="submit"]'); submit.disabled = true;
            ajax.delete(stockUrls.removeStockById(this.id), (data,status) => {
                if (!this.pageRoot.isConnected) return;
                if (status === 204) location.hash = '#/';
                else { del.disabled = false; submit.disabled = false; this.status.textContent = message(data,status); }
            });
        });
        editor.append(del); this.content.append(editor);
    }
    render() {
        this.pageRoot = el('section', undefined, 'catalog inner-page'); this.parent.replaceChildren(this.pageRoot);
        this.status = el('p', '', 'status'); this.status.setAttribute('role','status');
        this.content = el('div');
        this.pageRoot.append(link('← Все товары', '#/', 'back-link'), this.status, this.content); this.getData();
    }
}
