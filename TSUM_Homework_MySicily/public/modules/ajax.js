class Ajax {
    get(url, callback) { return this.request('GET', url, null, callback); }
    post(url, data, callback) { return this.request('POST', url, data, callback); }
    patch(url, data, callback) { return this.request('PATCH', url, data, callback); }
    delete(url, callback) { return this.request('DELETE', url, null, callback); }

    request(method, url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url, true);
        xhr.timeout = 10000;
        if (data !== null) xhr.setRequestHeader('Content-Type', 'application/json');
        // Назначаем обработчики до отправки запроса.
        xhr.onload = () => this._handleResponse(xhr, callback);
        xhr.onerror = () => callback({ error: 'Сервер недоступен. Проверьте запуск Express и CORS.' }, 0);
        xhr.ontimeout = () => callback({ error: 'Сервер не ответил вовремя.' }, 0);
        xhr.send(data === null ? null : JSON.stringify(data));
        return xhr;
    }
    _handleResponse(xhr, callback) {
        let data;
        try { data = xhr.responseText ? JSON.parse(xhr.responseText) : null; }
        catch (_) { callback({ error: 'Некорректный JSON в ответе сервера' }, 0); return; }
        callback(data, xhr.status);
    }
}
export { Ajax };
export const ajax = new Ajax();
