import { el } from './dom.js';
export class FilterComponent {
    constructor(parent) { this.parent = parent; }
    render(onSearch, onLimit) {
        const controls = el('form', undefined, 'filters');
        controls.setAttribute('role','search');
        const searchLabel = el('label', 'Поиск по любым словам', 'search-label');
        const search = el('input'); search.type = 'search'; search.placeholder = 'Название, бренд, описание…';
        searchLabel.append(search); searchLabel.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#search"/></svg>');
        const actions=el('div', undefined, 'search-actions');
        const submit=el('button','Найти','search-submit'); submit.type='submit';
        const reset=el('button','Сбросить','search-reset'); reset.type='button';
        actions.append(submit,reset);
        const limitLabel = el('label', 'Максимум карточек');
        const limit = el('input'); limit.type = 'number'; limit.min = '1'; limit.step = '1'; limit.placeholder = 'Все';
        limitLabel.append(limit);
        let timer;
        function runSearch() { clearTimeout(timer); onSearch(search.value); }
        search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(runSearch, 250); });
        controls.addEventListener('submit', event => { event.preventDefault(); runSearch(); });
        reset.addEventListener('click', () => { search.value=''; runSearch(); search.focus(); });
        limit.addEventListener('input', () => {
            const value = Number(limit.value);
            onLimit(limit.value && Number.isSafeInteger(value) && value > 0 ? value : Infinity);
        });
        controls.append(searchLabel, actions, limitLabel); this.parent.append(controls);
    }
}
