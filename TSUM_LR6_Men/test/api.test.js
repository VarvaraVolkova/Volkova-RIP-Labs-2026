const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { createApp } = require('../src/index');

test('HTTP REST API: полный цикл и ошибки', async t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tsum-http-'));
    const file = path.join(dir, 'stocks.json');
    fs.writeFileSync(file, JSON.stringify([{ id: 1, title: 'Новый сезон', src: '/a.svg', text: 'Описание' }]));
    const server = createApp(file).listen(0, '127.0.0.1');
    t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); fs.rmSync(dir, { recursive: true, force: true }); });
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const request = (route, method = 'GET', body) => fetch(base + route, { method, headers: { 'Content-Type': 'application/json' }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    let r = await request('/stocks'); assert.equal(r.status, 200); assert.equal((await r.json()).length, 1);
    r = await request('/stocks?title=' + encodeURIComponent('СЕЗОН')); assert.equal((await r.json()).length, 1);
    r = await request('/stocks?q=' + encodeURIComponent('описание')); assert.equal(r.status, 200); assert.equal((await r.json()).length, 1);
    r = await request('/stocks?q=abc'); assert.equal((await r.json()).length, 0);
    r = await request('/stocks', 'POST', { src: '/assets/gift.svg', title: 'Подарки', text: 'Текст' }); assert.equal(r.status, 201); const id = (await r.json()).id;
    r = await request(`/stocks/${id}`); assert.equal(r.status, 200); assert.equal((await r.json()).title, 'Подарки');
    r = await request(`/stocks/${id}`, 'PATCH', { title: 'Новые подарки' }); assert.equal(r.status, 200); assert.equal((await r.json()).text, 'Текст');
    r = await request(`/stocks/${id}`, 'PATCH', { id: 99 }); assert.equal(r.status, 400);
    r = await request('/stocks', 'POST', { title: 'Нет полей' }); assert.equal(r.status, 400);
    r = await request('/stocks/1abc'); assert.equal(r.status, 400);
    r = await request(`/stocks/${id}`, 'DELETE'); assert.equal(r.status, 204); assert.equal(await r.text(), '');
    r = await request(`/stocks/${id}`); assert.equal(r.status, 404);
    r = await request('/not-found'); assert.equal(r.status, 404);
    r = await fetch(base + '/stocks', { method:'POST', headers:{'Content-Type':'application/json'}, body:'{' }); assert.equal(r.status, 400);
    r = await fetch(base + '/stocks', {headers:{Origin:'http://127.0.0.1:5500'}}); assert.equal(r.status,200); assert.equal(r.headers.get('access-control-allow-origin'), null);
    if (fs.existsSync(path.join(__dirname,'../public/index.html'))) {
        r = await request('/'); assert.equal(r.status,200); assert.match(await r.text(), /assets\/bundle\.js/);
        r = await request('/assets/bundle.js'); assert.equal(r.status,200);
        r = await request('/modules/ajax.js'); assert.equal(r.status,404);
        r = await request('/frontend/main.js'); assert.equal(r.status,404);
        r = await request('/assets/bundle.js.map'); assert.equal(r.status,404);
    }
});
