import { ajax } from '../modules/ajax.js';
import { stockUrls } from '../modules/stockUrls.js';
import { StockFormComponent } from '../components/StockFormComponent.js';
import { el, link, message } from '../components/dom.js';
export class CreatePage {
    constructor(parent) { this.parent = parent; }
    render() {
        const root = el('section', undefined, 'catalog inner-page create-page'); this.parent.replaceChildren(root);
        root.append(link('← Все товары', '#/', 'back-link'), el('p','КАТАЛОГ / НОВАЯ КАРТОЧКА','eyebrow'), el('h2','Добавить товар'));
        new StockFormComponent(root).render(null, (values, done) => {
            ajax.post(stockUrls.createStock(), values, (data,status) => {
                if (!root.isConnected) return;
                if (status !== 201) { done(message(data,status)); return; }
                done(); location.hash = `#/stocks/${data.id}`;
            });
        });
    }
}
