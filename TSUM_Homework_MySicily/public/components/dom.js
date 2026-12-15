export function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}
export function message(data, status) {
    return data?.error || `Ошибка HTTP ${status}`;
}
export function link(text, href, className = 'button secondary') {
    const node = el('a', text, className);
    node.href = href;
    return node;
}
