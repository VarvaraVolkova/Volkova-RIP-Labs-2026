const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const service = require('../src/services/stocksService');
const fileService = require('../src/services/fileService');

test('CRUD, поиск и сохранение в JSON', t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tsum-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const file = path.join(dir, 'stocks.json');
    fileService.writeData(file, [{ id: 1, title: 'Новый сезон', src: '/a.svg', text: 'Описание' }]);
    service.init(file);
    assert.equal(service.findAll().length, 1);
    assert.equal(service.findAll('СЕЗОН').length, 1);
    assert.equal(service.findAll('нет').length, 0);
    assert.equal(service.findOne(1).title, 'Новый сезон');
    const stock = service.create({ title: 'Подарки', src: '/b.svg', text: 'Текст' });
    assert.equal(stock.id, 2);
    assert.equal(fileService.readData(file).length, 2);
    const updated = service.update(2, { title: 'Новые подарки', id: 99 });
    assert.equal(updated.id, 2);
    assert.equal(updated.title, 'Новые подарки');
    assert.equal(updated.text, 'Текст');
    assert.equal(service.update(999, { title: 'Нет' }), null);
    assert.equal(service.remove(2), true);
    assert.equal(service.remove(2), false);
    assert.equal(service.findOne(2), undefined);
    assert.equal(fileService.readData(file).length, 1);
});
test('Ошибки чтения файла не скрываются', () => {
    assert.throws(() => fileService.readData(path.join(os.tmpdir(), 'nonexistent-tsum-test.json')));
});

test('Полнотекстовый поиск по названию, бренду, описанию и нескольким словам', t => {
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tsum-search-'));
    t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
    const file=path.join(dir,'stocks.json');
    fileService.writeData(file,[
        {id:1,title:'Шуба',brand:'MVST',text:'Подборка. Тёплая вещь',price:11950000},
        {id:2,title:'Сумка',brand:'JACQUEMUS',text:'Красная сумка. Подборка',price:170500}
    ]);
    service.init(file);
    const search=q=>service.findAll(undefined,q).map(x=>x.id);
    assert.deepEqual(search('ПОДБОРКА'),[1,2]);
    assert.deepEqual(search('теплая'),[1]);
    assert.deepEqual(search('jacquemus красная'),[2]);
    assert.deepEqual(search('сум'),[2]);
    assert.deepEqual(search('неизвестное'),[]);
    assert.deepEqual(search('  '),[1,2]);
    assert.deepEqual(search('170500'),[2]);
    assert.deepEqual(service.findAll('Шуба','подборка').map(x=>x.id),[1]);
    assert.deepEqual(service.findAll('подборка'),[]);
});

test('Мужской раздел и изменение категории', t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tsum-category-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const file = path.join(dir, 'stocks.json');
    const products = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/stocks.json'), 'utf8'));
    fileService.writeData(file, products);
    service.init(file);
    assert.equal(service.findAll().filter(p => p.category === 'Мужское').length, 5);
    assert.equal(service.findAll().filter(p => p.category === 'Женское').length, 4);
    assert.equal(service.findAll(undefined, 'gucci')[0].category, 'Мужское');
    const stock = service.create({ title: 'Портфель', src: '/a.jpg', text: 'Описание', category: 'Мужское' });
    assert.equal(stock.category, 'Мужское');
    assert.equal(service.update(stock.id, { category: 'Женское' }).category, 'Женское');
    for (const product of products) assert.ok(fs.existsSync(path.join(__dirname, '../frontend/public', product.src)));
});
