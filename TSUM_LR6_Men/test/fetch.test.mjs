import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Ajax } from '../frontend/modules/ajax.js';
import { StockUrls } from '../frontend/modules/stockUrls.js';
test('fetch: GET, POST, PATCH, DELETE, JSON и 204', async () => {
    const calls=[];
    const api=new Ajax(async (url, options)=>{
        calls.push([url,options]);
        return options.method==='DELETE' ? new Response(null,{status:204}) : Response.json({id:5},{status:options.method==='POST'?201:200});
    });
    assert.deepEqual(await api.get('/stocks'),{id:5});
    await api.post('/stocks',{title:'Сумка'}); await api.patch('/stocks/5',{title:'My Sicily'});
    assert.equal(await api.delete('/stocks/5'),null);
    assert.deepEqual(calls.map(x=>x[1].method),['GET','POST','PATCH','DELETE']);
    assert.equal(calls[1][1].body,'{"title":"Сумка"}');
    assert.equal(calls[0][1].body,undefined);
});
test('fetch: HTTP ошибки и сетевые ошибки отклоняют Promise',async()=>{
    await assert.rejects(new Ajax(async()=>Response.json({error:'Не найдено'},{status:404})).get('/stocks/999'),{message:'Не найдено',status:404});
    await assert.rejects(new Ajax(async()=>{throw new Error('network');}).get('/stocks'),/network/);
});
test('URL: запросы на тот же origin и поиск',()=>{
    const urls=new StockUrls('http://localhost:3000');
    assert.equal(new URL(urls.searchStocks('красная сумка')).searchParams.get('q'),'красная сумка');
    assert.equal(urls.getStockById(2),'http://localhost:3000/stocks/2');
    assert.equal(urls.image('/assets/gift.svg'),'http://localhost:3000/assets/gift.svg');
});
