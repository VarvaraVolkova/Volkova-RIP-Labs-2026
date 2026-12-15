import { MainPage } from './pages/MainPage.js';
import { StockPage } from './pages/StockPage.js';
import { CreatePage } from './pages/CreatePage.js';
const root = document.querySelector('#app');
let currentPage;
function render() {
    currentPage?.dispose?.();
    const route = location.hash.slice(1) || '/';
    const match = route.match(/^\/stocks\/(\d+)$/);
    const page = match ? new StockPage(root, match[1]) : route === '/new' ? new CreatePage(root) : new MainPage(root, route);
    currentPage = page; page.render(); document.querySelectorAll('.mobile-nav a').forEach(a => a.classList.toggle('active',a.dataset.route===route)); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
