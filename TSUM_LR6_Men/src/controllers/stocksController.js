const stocksService = require('../services/stocksService');
const required = ['src', 'title', 'text'];
const fields = [...required, 'brand', 'price', 'category'];
const error = (res, status, message) => res.status(status).json({ error: message });

const parseId = (value) => {
    const id = Number(value);
    return /^\d+$/.test(value) && Number.isSafeInteger(id) && id > 0 ? id : null;
};

// Для POST обязательны все поля, для PATCH — хотя бы одно из них.
const validate = (body, partial = false) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
    const keys = Object.keys(body);
    if (!keys.length || keys.some(key => !fields.includes(key))) return null;
    if (Object.hasOwn(body, 'category') && !['Женское', 'Мужское', 'Детское'].includes(body.category)) return null;
    if (!partial && !required.every(field => Object.hasOwn(body, field))) return null;
    if (keys.some(key => key === 'price' ? !Number.isSafeInteger(body[key]) || body[key] < 0 : typeof body[key] !== 'string' || !body[key].trim())) return null;
    return Object.fromEntries(keys.map(key => [key, key === 'price' ? body[key] : body[key].trim()]));
};

const getAllStocks = (req, res) => {
    const { title, q } = req.query;
    if (title !== undefined && typeof title !== 'string') {
        return error(res, 400, 'Параметр title должен быть строкой');
    }
    if (q !== undefined && typeof q !== 'string') {
        return error(res, 400, 'Параметр q должен быть строкой');
    }
    res.json(stocksService.findAll(title, q));
};

const getStockById = (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return error(res, 400, 'Некорректный ID');
    const stock = stocksService.findOne(id);
    if (!stock) return error(res, 404, 'Карточка не найдена');
    res.json(stock);
};

const createStock = (req, res) => {
    const data = validate(req.body);
    if (!data) return error(res, 400, 'Укажите src, title и text; brand и цена (целое число) необязательны');
    const stock = stocksService.create(data);
    res.location(`/stocks/${stock.id}`).status(201).json(stock);
};

const updateStock = (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return error(res, 400, 'Некорректный ID');
    const data = validate(req.body, true);
    if (!data) return error(res, 400, 'Передайте допустимые поля карточки; ID изменять нельзя');
    const stock = stocksService.update(id, data);
    if (!stock) return error(res, 404, 'Карточка не найдена');
    res.json(stock);
};

const deleteStock = (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return error(res, 400, 'Некорректный ID');
    if (!stocksService.remove(id)) return error(res, 404, 'Карточка не найдена');
    res.status(204).send();
};

module.exports = { getAllStocks, getStockById, createStock, updateStock, deleteStock };
