const fileService = require('./fileService');

let dataFilePath;
const init = (filePath) => { dataFilePath = filePath; };

// Поиск без учёта регистра, с поддержкой е/ё и нескольких слов.
const normalize = value => String(value ?? '').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е');

const findAll = (title, q) => {
    const stocks = fileService.readData(dataFilePath);
    const titleFilter = normalize(title).trim();
    const words = normalize(q).trim().split(/\s+/).filter(Boolean);
    return stocks.filter(stock => {
        if (titleFilter && !normalize(stock.title).includes(titleFilter)) return false;
        // Ищем во всех текстовых полях товара, кроме технического пути к фото.
        const searchable = normalize([
            ...Object.entries(stock).filter(([key, value]) => key !== 'src' && typeof value === 'string').map(([, value]) => value),
            stock.price, typeof stock.price === 'number' ? new Intl.NumberFormat('ru-RU').format(stock.price) : ''
        ].join(' '));
        return words.every(word => searchable.includes(word));
    });
};

const findOne = (id) => findAll().find(stock => stock.id === id);

const create = ({ src, title, text, brand, price, category = 'Женское' }) => {
    const stocks = findAll();
    const newId = stocks.length ? Math.max(...stocks.map(s => s.id)) + 1 : 1;
    const newStock = { id: newId, src, title, text, category, ...(brand !== undefined ? { brand } : {}), ...(price !== undefined ? { price } : {}) };
    stocks.push(newStock);
    fileService.writeData(dataFilePath, stocks);
    return newStock;
};

const update = (id, stockData) => {
    const stocks = findAll();
    const index = stocks.findIndex(stock => stock.id === id);
    if (index === -1) return null;
    // ID и посторонние поля не могут быть изменены.
    for (const field of ['src', 'title', 'text', 'brand', 'price', 'category']) {
        if (Object.hasOwn(stockData, field)) stocks[index][field] = stockData[field];
    }
    fileService.writeData(dataFilePath, stocks);
    return stocks[index];
};

const remove = (id) => {
    const stocks = findAll();
    const filtered = stocks.filter(stock => stock.id !== id);
    if (filtered.length === stocks.length) return false;
    fileService.writeData(dataFilePath, filtered);
    return true;
};

module.exports = { init, findAll, findOne, create, update, remove };
