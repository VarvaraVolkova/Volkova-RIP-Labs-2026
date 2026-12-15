import * as t from '../modules/variantTasks.js';
import {countBrandPrefixes,flattenProducts} from '../modules/catalogTasks.js';
import {el} from './dom.js';
export class VariantTasksComponent {
    constructor(parent,products){this.parent=parent;this.products=products;}
    render(){
        const ids=this.products.map(p=>p.id), prices=this.products.map(p=>p.price).filter(Number.isFinite), brands=this.products.map(p=>p.brand), brand=(brands[0]||'MVST').toLowerCase().replace(/[^a-z]/g,'');
        const entries=[
            ['2.1','НОД количества товаров',t.euclid,[12,18,24]],
            ['2.2','Диапазоны артикулов',t.ranges,[[...ids,10,11,12]]],
            ['2.3','Непрерывное наличие',t.longestAvailable,['10111100111']],
            ['2.4','Разница коллекций',t.diff,[ids,ids.slice(0,1)]],
            ['2.5','Пары товаров по бюджету',t.findCouple,[prices,(prices[0]||0)+(prices[1]||0)]],
            ['2.6','Разница пар продаж',t.maxQuality,[[5,6,2,7,4]]],
            ['2.7','Диагонали матрицы продаж',t.diagonalSum,[[[1,2,3],[4,5,6],[7,8,9]]]],
            ['2.8','Сумма уникальных цен',t.uniqueSum,[[...prices,...prices.slice(0,1)]]],
            ['2.9','Сравнение состава коллекций',t.sameCollection,[ids,[...ids].reverse()]],
            ['2.10','Префиксы бренда',countBrandPrefixes,[[brand.slice(0,1),brand,'x'],brand]],
            ['2.11','Цены по убыванию',t.descending,[prices.slice(0,2),prices.slice(2)]],
            ['2.12','Сравнение карточек',t.isEqual,[this.products[0]||{},this.products[0]||{}]],
            ['2.13','Исключение артикулов',t.removeValues,[ids,...ids.slice(0,1)]],
            ['3.1','Объединение характеристик',t.merge,[{brand:brands[0]||'MVST',price:prices[0]||0},{price:0,category:'Женское'}]],
            ['3.2','Обратный порядок витрины',t.inverse,[brands,1]],
            ['3.3','Единая коллекция',flattenProducts,[[brands.slice(0,1),[brands.slice(1)]]]],
            ['3.4','Сортировка слов описания',t.sortWords,['красная сумка коллекция']],
            ['3.5','Группы анаграмм в тегах',t.anagram,[['bag','gab','coat','act','cat']]],
            ['3.6','Сжатие кода наличия',t.rle,['AAAABBBCCAA']],
            ['3.7','Плоские характеристики товара',t.plainify,[{brand:brands[0]||'MVST',details:{price:prices[0]||0,category:'Женское'}}]],
            ['3.8','Палиндром промокода (2 способа)',v=>({reverse:t.palindrome(v),loop:t.palindromeLoop(v)}),['TSUMMUST']]
        ];
        const details=el('details',undefined,'hw-tool');details.append(el('summary','Другие варианты заданий (2.1–2.13 и 3.1–3.8)'));
        const select=el('select');for(const [id,title] of entries){const option=el('option',`${id} · ${title}`);option.value=id;select.append(option);}
        const label=el('label','Выберите вариант');label.append(select);
        const argsLabel=el('label','Аргументы функции (JSON-массив)');const input=el('textarea');input.rows=6;argsLabel.append(input);
        const result=el('pre',undefined,'hw-result');const run=el('button','Выполнить','button');
        function selected(){return entries.find(e=>e[0]===select.value);}
        function reset(){input.value=JSON.stringify(selected()[3],null,2);result.textContent='';}
        select.addEventListener('change',reset);run.addEventListener('click',()=>{try{const args=JSON.parse(input.value);if(!Array.isArray(args))throw Error('Введите массив аргументов');result.textContent=JSON.stringify(selected()[2](...args),null,2);}catch(e){result.textContent='Ошибка: '+e.message;}});reset();details.append(label,argsLabel,run,result);this.parent.append(details);
    }
}
