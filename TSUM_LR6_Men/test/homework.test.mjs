import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countBrandPrefixes, flattenProducts, TsumCollection } from '../frontend/modules/catalogTasks.js';
import { readFileSync } from 'node:fs';
test('2.10: counts all matching words including repeats',()=>{
    assert.equal(countBrandPrefixes(['m','mv','mvst','vst','m'],'mvst'),4);
    assert.equal(countBrandPrefixes(['a','b','c','ab','bc','abc'],'abc'),3);
    assert.equal(countBrandPrefixes([],'mvst'),0);
});
test('3.3: arbitrary nesting and order',()=>{
    assert.deepEqual(flattenProducts([1,2,3,[4,5,6,[10,20,30]]]),[1,2,3,4,5,6,10,20,30]);
    assert.deepEqual(flattenProducts([[],[[1]],[],[[[2]]]]),[1,2]);
    assert.deepEqual(flattenProducts([]),[]);
});
test('catalog class: returns nine real product objects',()=>{
    const products=JSON.parse(readFileSync(new URL('../src/data/stocks.json',import.meta.url)));
    const collection=new TsumCollection(products);
    assert.equal(collection.getBrands().length,8);
    assert.deepEqual(collection.getProductList(),products);
});
test('binary GLB file is present and structurally valid',()=>{
    const file=readFileSync(new URL('../frontend/public/models/tsum-bag.glb',import.meta.url));
    assert.equal(file.toString('ascii',0,4),'glTF'); assert.equal(file.readUInt32LE(4),2);assert.equal(file.readUInt32LE(8),file.length);
    const json=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)));assert.ok(json.meshes.length>0);
});
import * as t from '../frontend/modules/variantTasks.js';
test('other variants: level 2',()=>{
assert.equal(t.euclid(12,18,24),6);assert.equal(t.ranges([1,2,3,5,6,7,10]),'1-3,5-7,10');assert.equal(t.longestAvailable('100111110'),5);assert.deepEqual(t.diff([1,2],[2]),[1]);assert.deepEqual(t.findCouple([1,4,2,3,1],5),['1+4','2+3']);assert.equal(t.maxQuality([5,6,2,7,4]),34);assert.equal(t.diagonalSum([[1,2,3],[4,5,6],[7,8,9]]),25);assert.equal(t.uniqueSum([1,2,1,3]),5);assert.equal(t.sameCollection([1,2,1],[1,1,2]),true);assert.equal(t.sameCollection([1,2],[1,1]),false);assert.equal(t.descending([1,2,3],[-1,-10,20]),'20 3 2 1 -1 -10');assert.equal(t.isEqual({a:[1]},{a:[1]}),true);assert.deepEqual(t.removeValues([1,2,3,1,2],1,2),[3]);
});
test('other variants: level 3',()=>{
assert.equal(t.merge({a:1},{a:2,b:3}).a,1);assert.deepEqual(t.inverse([1,2,3,4],-1),[3,2,1,4]);assert.equal(t.sortWords('cab ba'),'Ab Abc');assert.deepEqual(t.anagram(['bag','gab','x']),[['bag','gab']]);assert.equal(t.rle('AAAABBBCCAA'),'A4B3C2A2');assert.equal(t.plainify({a:{b:1}})['a.b'],1);for(const f of [t.palindrome,t.palindromeLoop]){assert.equal(f('А роза упала на лапу Азора'),true);assert.equal(f(1890),false);}
});
