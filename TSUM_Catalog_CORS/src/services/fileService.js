const fs = require('node:fs');

// Ошибки не скрываем: они попадут в глобальный обработчик Express.
const readData = (filePath) => {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (!Array.isArray(data)) throw new Error('В файле ожидается массив карточек');
    return data;
};

const writeData = (filePath, data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
};

module.exports = { readData, writeData };
