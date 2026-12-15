import { CatalogTasksComponent } from '../components/CatalogTasksComponent.js';
import { ajax } from '../modules/ajax.js';
import { stockUrls } from '../modules/stockUrls.js';
import { ProductCardComponent, favorites } from '../components/ProductCardComponent.js';
import { FilterComponent } from '../components/FilterComponent.js';
import { el, link, message } from '../components/dom.js';
export class MainPage {
    constructor(parent, mode='/') { this.parent=parent;this.items=[];this.limit=Infinity;this.version=0;this.mode=mode;this.category='Женское'; }
    getData(query='') {
        if(!this.pageRoot.isConnected)return;
        const version=++this.version;this.status.textContent='Загрузка товаров…';this.cards.replaceChildren();this.items=[];
        ajax.get(stockUrls.searchStocks(query),(data,status)=>{
            if(!this.pageRoot.isConnected||version!==this.version)return;
            if(status!==200||!Array.isArray(data)){this.status.textContent=message(data,status);return;}
            this.items=data;this.renderData();this.homework.replaceChildren();new CatalogTasksComponent(this.homework,data).render();
        });
    }
    renderData(){
        this.cards.replaceChildren();
        let items=this.category==='Женское'?this.items:[];
        if(this.mode==='/favorites')items=items.filter(x=>favorites.has(x.id));
        if(this.mode==='/brands')items=[...items].sort((a,b)=>(a.brand||'').localeCompare(b.brand||''));
        const visible=items.slice(0,this.limit);visible.forEach(item=>new ProductCardComponent(this.cards).render(item));
        this.status.textContent=items.length?`Показано: ${visible.length} из ${items.length}`:this.category!=='Женское'?'В учебном каталоге пока нет товаров этой категории.':'Ничего не найдено';
    }
    render(){
        this.pageRoot=el('section',undefined,'catalog');this.parent.replaceChildren(this.pageRoot);
        new FilterComponent(this.pageRoot).render(query=>this.getData(query),limit=>{this.limit=limit;this.renderData();});
        const categories=el('div',undefined,'categories');
        for(const name of ['Женское','Мужское','Детское']){const button=el('button',name);button.type='button';button.setAttribute('aria-pressed',String(name===this.category));button.addEventListener('click',()=>{this.category=name;for(const b of categories.children)b.setAttribute('aria-pressed',String(b===button));this.renderData();});categories.append(button);}
        const heading=el('div',undefined,'section-heading');heading.append(el('h1',this.mode==='/favorites'?'Избранное':this.mode==='/brands'?'Бренды':this.mode==='/catalog'?'Каталог новинок':'Новые поступления'),el('p','Подборка одежды и аксессуаров')); 
        const meta=el('div',undefined,'catalog-meta');this.status=el('p','','status');this.status.setAttribute('role','status');meta.append(this.status,link('+ Добавить товар','#/new','text-link'));
        this.cards=el('div',undefined,'cards');this.homework=el('div');this.pageRoot.append(categories,heading,meta,this.cards,this.homework);
        if(this.mode==='/')this.pageRoot.append(link('Смотреть все новинки','#/catalog','all-link'));
        this.pageRoot.append(el('p','Учебный каталог. Фотографии и цены из предоставленных скриншотов ЦУМа.','catalog-note'));
        this.getData();
    }
}
