const express = require('express');
const path = require('node:path');
const stocksRouter = require('./routes/stocks');
const stocksService = require('./services/stocksService');

const createApp = (dataFilePath = path.join(__dirname, 'data/stocks.json')) => {
    const app = express();
    stocksService.init(dataFilePath);
    // Учебный режим: Origin намеренно не разрешается по умолчанию.
    // OPTIONS обрабатывается отдельно; CORS проверяет сам браузер.
    app.use((req, res, next) => {
        const origin = req.headers.origin;
        if (origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
            res.vary('Origin');
            // Альтернативный безопасный режим для проверки без расширения.
            if (process.env.TSUM_ALLOW_LOCAL_CORS === '1') {
                res.setHeader('Access-Control-Allow-Origin', origin);
            }
            if (req.method === 'OPTIONS') return res.sendStatus(204);
        }
        next();
    });
    app.use(express.json());
    app.use((req, res, next) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
        next();
    });
    app.use('/stocks', stocksRouter);
    app.use('/assets', express.static(path.join(__dirname, '../public/assets')));
    app.get('/', (req, res) => res.type('text').send('API ЦУМ работает. Откройте public/index.html через Live Server.'));
    app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));
    app.use((err, req, res, next) => {
        if (res.headersSent) return next(err);
        if (err.type === 'entity.parse.failed') {
            return res.status(400).json({ error: 'Некорректный JSON' });
        }
        if (err.status === 413) return res.status(413).json({ error: 'Слишком большой запрос' });
        console.error(err);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    });
    return app;
};

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    createApp().listen(PORT, () => console.log(`Сервер запущен по адресу http://localhost:${PORT}`));
}
module.exports = { createApp };
