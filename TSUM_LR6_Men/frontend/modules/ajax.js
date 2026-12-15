// API ЛР №6: fetch возвращает Promise, без XHR и сетевых callback.
export class Ajax {
    constructor(fetcher = (...args) => fetch(...args)) { this.fetcher = fetcher; }
    get(url) { return this.request('GET', url); }
    post(url, data) { return this.request('POST', url, data); }
    patch(url, data) { return this.request('PATCH', url, data); }
    delete(url) { return this.request('DELETE', url); }
    async request(method, url, data) {
        const options = { method, signal: AbortSignal.timeout(10000) };
        if (data !== undefined) {
            options.headers = { 'Content-Type': 'application/json' };
            options.body = JSON.stringify(data);
        }
        const response = await this.fetcher(url, options);
        const payload = response.status === 204 ? null : await response.json();
        if (!response.ok) {
            const error = new Error(payload?.error || `Ошибка HTTP ${response.status}`);
            error.status = response.status;
            throw error;
        }
        return payload;
    }
}
export const ajax = new Ajax();
