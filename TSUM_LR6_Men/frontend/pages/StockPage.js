import { ProductModelComponent } from '../components/ProductModelComponent.js';
import { ajax } from '../modules/ajax.js';
import { stockUrls } from '../modules/stockUrls.js';
import { ProductCardComponent } from '../components/ProductCardComponent.js';
import { StockFormComponent } from '../components/StockFormComponent.js';
import { el, link, message } from '../components/dom.js';
export class StockPage {
    constructor(parent, id) { this.parent = parent; this.id = id; }
    async getData() {
        this.status.textContent = 'Загрузка карточки…';
        try {
            const data = await ajax.get(stockUrls.getStockById(this.id));
            if (!this.pageRoot.isConnected) return;
            this.status.textContent = ''; this.renderData(data);
        } catch(error) { if(this.pageRoot.isConnected) this.status.textContent=error.message; }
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
        new StockFormComponent(editor).render(item, async values => {
            const changes = Object.fromEntries(Object.entries(values).filter(([key,value]) => item[key] !== value));
            if (!Object.keys(changes).length) throw new Error('Нет изменений.');
            del.disabled = true;
            try {
                const data = await ajax.patch(stockUrls.updateStockById(this.id), changes);
                if (!this.pageRoot.isConnected) return;
                this.renderData(data); this.status.textContent = 'Изменения сохранены.';
            } finally { del.disabled = false; }
        });
        del.addEventListener('click', async () => {
            if (!confirm(`Удалить «${item.title}»?`)) return;
            del.disabled = true;
            const submit = editor.querySelector('button[type="submit"]'); submit.disabled = true;
            try {
                await ajax.delete(stockUrls.removeStockById(this.id));
                if (this.pageRoot.isConnected) location.hash = '#/';
            } catch(error) { if(this.pageRoot.isConnected) this.status.textContent = error.message; }
            finally { del.disabled = false; submit.disabled = false; }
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
