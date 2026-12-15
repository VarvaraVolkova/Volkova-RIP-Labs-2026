// Тестовые данные (позже заменяются данными с бекенда)
// Фото: Unsplash (бесплатная лицензия). Если фото не загрузилось, подставляется images/fallback.svg
const photo = (id, w = 1400) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

export const promos = [
    {
        id: 'promo-1',
        src: photo('j7_iiWrMs-8', 2000),
        eyebrow: 'Осень — Зима 2026',
        title: 'Пальто и тренчи',
        text: 'Новая коллекция верхней одежды уже в ЦУМ',
        button: 'Смотреть коллекцию',
    },
    {
        id: 'promo-2',
        src: photo('XqwOmPzdIbI', 2000),
        eyebrow: 'Эксклюзивно',
        title: 'Бежевый — цвет сезона',
        text: 'Тренчи, пальто и аксессуары в благородных оттенках',
        button: 'Выбрать образ',
    },
    {
        id: 'promo-3',
        src: photo('uJMLbCTXUyo', 2000),
        eyebrow: 'Акцент сезона',
        title: 'Яркие цвета',
        text: 'Красное пальто как главная вещь гардероба',
        button: 'Подробнее',
    },
];

export const brands = ['Max Mara', 'Saint Laurent', 'Balenciaga', 'Burberry', 'Loro Piana', 'Prada', 'Valentino'];

export const products = [
    {
        id: 1,
        brand: 'Max Mara',
        title: 'Пальто из шерсти и кашемира',
        price: '189 000 ₽',
        badge: 'New',
        text: 'Классическое пальто прямого кроя из шерсти и кашемира. Двубортная застёжка, широкие лацканы, подкладка из вискозы.',
        images: [photo('THXce_MY8r0', 1000), photo('j7_iiWrMs-8', 1000), photo('uJMLbCTXUyo', 1000)],
        sizes: ['40', '42', '44', '46', '48'],
    },
    {
        id: 2,
        brand: 'Burberry',
        title: 'Тренч бежевый',
        price: '142 000 ₽',
        badge: 'Хит',
        text: 'Легендарный тренч из габардина с поясом и погонами. Водоотталкивающая пропитка, съёмная подкладка.',
        images: [photo('XqwOmPzdIbI', 1000), photo('L0UEzixY27s', 1000), photo('j7_iiWrMs-8', 1000)],
        sizes: ['40', '42', '44', '46'],
    },
    {
        id: 3,
        brand: 'Saint Laurent',
        title: 'Сумка из натуральной кожи',
        price: '240 000 ₽',
        badge: '',
        text: 'Вместительная сумка из телячьей кожи с регулируемым ремнём и золотистой фурнитурой.',
        images: [photo('uCH_6RofkH8', 1000), photo('2bPimrz-Lgo', 1000), photo('5gLGirjCf7Q', 1000), photo('czC2zv1Dy1g', 1000)],
        sizes: ['One size'],
    },
    {
        id: 4,
        brand: 'Balenciaga',
        title: 'Кроссовки белые',
        price: '95 000 ₽',
        badge: 'Limited',
        text: 'Массивные кроссовки на плотной подошве. Верх из кожи и текстиля, лимитированная серия.',
        images: [photo('1NXsoyQaP5M', 1000), photo('NUoPWImmjCU', 1000), photo('jKZ8qO6juik', 1000), photo('QrgRNPSku4c', 1000)],
        sizes: ['38', '39', '40', '41', '42', '43'],
    },
    {
        id: 5,
        brand: 'Valentino',
        title: 'Пальто красное оверсайз',
        price: '215 000 ₽',
        badge: 'New',
        text: 'Пальто свободного кроя насыщенного красного цвета из итальянской шерсти.',
        images: [photo('uJMLbCTXUyo', 1000), photo('THXce_MY8r0', 1000), photo('XqwOmPzdIbI', 1000)],
        sizes: ['40', '42', '44'],
    },
    {
        id: 6,
        brand: 'Loro Piana',
        title: 'Пальто коричневое из кашемира',
        price: '320 000 ₽',
        badge: '',
        text: 'Пальто из 100% кашемира мягкого коричневого оттенка. Ручная работа, Италия.',
        images: [photo('oJoeGnj8OMM', 1000), photo('L0UEzixY27s', 1000), photo('THXce_MY8r0', 1000)],
        sizes: ['42', '44', '46', '48'],
    },
];
