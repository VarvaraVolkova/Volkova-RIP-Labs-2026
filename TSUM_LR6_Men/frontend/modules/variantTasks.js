// Дополнительные варианты методички. Все функции независимы от DOM.
export function euclid(...quantities) {
    if (!quantities.length || quantities.some(n=>!Number.isSafeInteger(n)||n<=0)) throw new Error('Нужны натуральные числа');
    return quantities.reduce((a,b)=>{while(b!==0){[a,b]=[b,a%b];}return a;});
}
export function ranges(productIds) {
    const ids=[...new Set(productIds)].sort((a,b)=>a-b), result=[];
    if (!ids.length) return '';
    let start=ids[0], end=start;
    for(const id of ids.slice(1)){if(id===end+1)end=id;else{result.push(start===end?`${start}`:`${start}-${end}`);start=end=id;}}
    result.push(start===end?`${start}`:`${start}-${end}`);return result.join(',');
}
export function longestAvailable(status){let current=0,best=0;for(const digit of status){current=digit==='1'?current+1:0;best=Math.max(best,current);}return best;}
export const diff=(catalog,excluded)=>catalog.filter(id=>!excluded.includes(id));
export function findCouple(prices,budget){const pairs=new Set();for(let i=0;i<prices.length;i++)for(let j=i+1;j<prices.length;j++)if(prices[i]+prices[j]===budget)pairs.add([prices[i],prices[j]].sort((a,b)=>a-b).join('+'));return [...pairs];}
export function maxQuality(values){if(values.length<4)throw new Error('Нужны 4 значения');let best=-Infinity;for(let i=0;i<values.length;i++)for(let j=i+1;j<values.length;j++)for(let k=0;k<values.length;k++)for(let l=k+1;l<values.length;l++)if(new Set([i,j,k,l]).size===4)best=Math.max(best,values[i]*values[j]-values[k]*values[l]);return best;}
export function diagonalSum(matrix){return matrix.reduce((sum,row,i)=>sum+row[i]+(i===matrix.length-1-i?0:row[matrix.length-1-i]),0);}
export function uniqueSum(prices){const counts=new Map();for(const p of prices)counts.set(p,(counts.get(p)||0)+1);return [...counts].reduce((s,[p,n])=>s+(n===1?p:0),0);}
export function sameCollection(a,b){if(a.length!==b.length)return false;const counts=new Map();for(const id of a)counts.set(id,(counts.get(id)||0)+1);for(const id of b){if(!counts.get(id))return false;counts.set(id,counts.get(id)-1);}return true;}
export const descending=(...priceLists)=>priceLists.flat().sort((a,b)=>b-a).join(' ');
export function isEqual(a,b){if(Object.is(a,b))return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;if(Array.isArray(a)&&a.length!==b.length)return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&isEqual(a[k],b[k]));}
export const removeValues=(products,...excluded)=>products.filter(p=>!excluded.includes(p));
export function merge(...cards){const result=Object.create(null);for(const card of cards)for(const [key,value] of Object.entries(card))if(!Object.hasOwn(result,key))result[key]=value;return result;}
export function inverse(products,keep=0){const count=Math.min(Math.abs(keep),products.length);return keep<0?[...products.slice(0,products.length-count).reverse(),...products.slice(products.length-count)]:[...products.slice(0,count),...products.slice(count).reverse()];}
export function sortWords(description){return description.trim().split(/\s+/).filter(Boolean).map(word=>{const sorted=[...word.toLowerCase()].sort((a,b)=>a.localeCompare(b)).join('');return sorted[0].toUpperCase()+sorted.slice(1);}).sort((a,b)=>a.localeCompare(b)).join(' ');}
export function anagram(words){const groups=new Map();for(const word of words){const key=[...word.toLowerCase()].sort().join('');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(word);}return [...groups.values()].filter(g=>g.length>1).map(g=>g.sort((a,b)=>a.localeCompare(b))).sort((a,b)=>a[0].localeCompare(b[0]));}
export function rle(stockCode){let result='', previous='',count=0;for(const ch of stockCode){if(ch!==previous&&count){result+=previous+(count>1?count:'');count=0;}previous=ch;count++;}return result+(count?previous+(count>1?count:''):'');}
export function plainify(card){const output=Object.create(null);function visit(value,key){if(value!==null&&typeof value==='object'&&Object.keys(value).length){for(const [k,v] of Object.entries(value))visit(v,key?`${key}.${k}`:k);}else output[key]=value;}for(const [key,value] of Object.entries(card))visit(value,key);return output;}
const clean=value=>String(value).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
export function palindrome(value){const s=clean(value);return s===[...s].reverse().join('');}
export function palindromeLoop(value){const letters=[...clean(value)];while(letters.length>1){if(letters.shift()!==letters.pop())return false;}return true;}
