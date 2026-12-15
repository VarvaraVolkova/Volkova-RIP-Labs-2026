import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Ajax } from '../public/modules/ajax.js';
import { StockUrls } from '../public/modules/stockUrls.js';
class FakeXHR {
    open(method, url, async) { Object.assign(this,{method,url,async}); }
    setRequestHeader(name,value) { this.header = [name,value]; }
    send(body) { this.body = body; }
    finish(status, data) { this.status = status; this.responseText = data; this.onload(); }
}
test('URL: адреса, кодирование поиска и ID', () => {
    const u = new StockUrls('http://localhost:3000');
    assert.equal(u.getStocks(), 'http://localhost:3000/stocks');
    assert.equal(new URL(u.getStocks('Новый сезон')).searchParams.get('title'), 'Новый сезон');
    assert.equal(new URL(u.searchStocks('подборка сумка')).searchParams.get('q'), 'подборка сумка');
    assert.equal(u.searchStocks(' '), u.getStocks());
    assert.equal(u.createStock(), u.getStocks());
    for (const fn of ['getStockById','removeStockById','updateStockById']) assert.equal(u[fn](2), 'http://localhost:3000/stocks/2');
    assert.equal(u.image('/assets/gift.svg'), 'http://localhost:3000/assets/gift.svg');
});
test('XHR: GET, POST, PATCH, DELETE, ошибки и пустой ответ', () => {
    globalThis.XMLHttpRequest = FakeXHR;
    const a = new Ajax(), url='http://localhost:3000/stocks', results=[];
    const cb = (data,status) => results.push([data,status]);
    let x = a.get(url,cb); assert.equal(x.method,'GET'); assert.equal(x.body,null); assert.equal(x.async,true); x.finish(200,'[]');
    x = a.post(url,{title:'Новая'},cb); assert.equal(x.method,'POST'); assert.equal(x.body,'{"title":"Новая"}'); assert.deepEqual(x.header,['Content-Type','application/json']); x.finish(201,'{"id":5}');
    x = a.patch(url+'/5',{title:'Другая'},cb); assert.equal(x.method,'PATCH'); x.finish(200,'{"id":5}');
    x = a.delete(url+'/5',cb); assert.equal(x.method,'DELETE'); x.finish(204,'');
    x = a.get(url+'/5',cb); x.finish(404,'{"error":"Карточка не найдена"}');
    x = a.get(url,cb); x.onerror(); assert.equal(results.at(-1)[1],0);
    x = a.get(url,cb); x.ontimeout(); assert.equal(results.at(-1)[1],0);
    x = a.get(url,cb); x.finish(200,'invalid'); assert.equal(results.at(-1)[1],0);
    assert.deepEqual(results.slice(0,5),[[[],200],[{id:5},201],[{id:5},200],[null,204],[{error:'Карточка не найдена'},404]]);
    delete globalThis.XMLHttpRequest;
});
