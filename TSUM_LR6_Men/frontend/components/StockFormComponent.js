import { el } from './dom.js';
export class StockFormComponent {
    constructor(parent) { this.parent = parent; }
    render(item, onSubmit) {
        const form = el('form', undefined, 'stock-form');
        for (const [name, label, initial] of [['title','Название', ''], ['brand','Бренд', ''], ['price','Цена, ₽', ''], ['src','Изображение (URL или путь)', ''], ['text','Описание','']]) {
            const wrapper = el('label', label);
            const input = el(name === 'text' ? 'textarea' : 'input');
            input.name = name; input.required = !['brand','price'].includes(name); if(name === 'price'){input.type='number'; input.min='0'; input.step='1';} input.value = item?.[name] ?? initial;
            if (name === 'text') input.rows = 4;
            wrapper.append(input); form.append(wrapper);
        }
        const categoryLabel = el('label', 'Раздел каталога');
        const category = el('select'); category.name = 'category';
        for (const name of ['Женское', 'Мужское', 'Детское']) { const option = el('option', name); option.value = name; category.append(option); }
        category.value = item?.category || 'Женское'; categoryLabel.append(category); form.append(categoryLabel);
        const submit = el('button', item ? 'Сохранить изменения' : 'Создать карточку');
        submit.type = 'submit';
        const status = el('p', '', 'status'); status.setAttribute('role','status');
        form.append(submit, status);
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const values = Object.fromEntries([...new FormData(form)].map(([k,v]) => [k, v.trim()]));
            if (['title','src','text'].some(k => !values[k])) { status.textContent = 'Заполните обязательные поля.'; return; }
            if(values.price === '') delete values.price; else values.price = Number(values.price);
            if(!values.brand) delete values.brand;
            submit.disabled = true; status.textContent = 'Сохранение…';
            try { await onSubmit(values); status.textContent = 'Сохранено.'; }
            catch(error) { status.textContent = error.message; }
            finally { submit.disabled = false; }
        });
        this.parent.append(form);
    }
}
