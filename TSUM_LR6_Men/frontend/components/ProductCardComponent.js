import { stockUrls } from '../modules/stockUrls.js';
import { el, link } from './dom.js';
export const favorites = new Set(JSON.parse(localStorage.getItem('tsum-favorites') || '[]'));
export class ProductCardComponent {
    constructor(parent) { this.parent = parent; }
    render(item, detail = false) {
        const card = el('article', undefined, detail ? 'card detail-card' : 'card');
        const frame = el(detail ? 'div' : 'a', undefined, 'product-image');
        if (!detail) { frame.href = `#/stocks/${item.id}`; frame.setAttribute('aria-label', item.title); }
        const img = el('img'); img.src = stockUrls.image(item.src); img.alt = `${item.brand || ''} ${item.title}`.trim();
        const unavailable = el('span', 'Фото недоступно', 'image-error');
        img.addEventListener('error', () => frame.classList.add('failed'), { once:true });
        frame.append(img, unavailable);
        const body = el('div', undefined, 'card-body');
        body.append(el('span', item.brand || 'КАТАЛОГ ЦУМ', 'number'), el(detail ? 'h1' : 'h3', item.title));
        if (typeof item.price === 'number') body.append(el('div', (item.pricePrefix === 'от' ? 'от ' : '') + new Intl.NumberFormat('ru-RU').format(item.price) + ' ₽', 'product-price'));
        if (detail) body.append(el('p', item.text));
        else body.append(link('Подробнее', `#/stocks/${item.id}`, 'button secondary'));
        card.append(frame,body);
        if (!detail) {
            const fav = el('button', undefined, 'fav'); fav.type='button'; fav.setAttribute('aria-label','Избранное: '+item.title);
            fav.innerHTML='<svg><use href="#heart"/></svg>';
            const update=()=>{fav.classList.toggle('active',favorites.has(item.id));fav.setAttribute('aria-pressed',String(favorites.has(item.id)));};update();
            fav.addEventListener('click',()=>{if(favorites.has(item.id)) favorites.delete(item.id);else favorites.add(item.id);localStorage.setItem('tsum-favorites',JSON.stringify([...favorites]));update();});card.append(fav);
        }
        this.parent.append(card); return card;
    }
}
