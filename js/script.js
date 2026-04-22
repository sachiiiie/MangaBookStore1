// Загальні функції для всіх сторінок

// Активний пункт меню підсвічувати (за бажанням)
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();
    const menuLinks = document.querySelectorAll('.nav-menu a');
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.style.color = '#d32f2f';
            link.style.fontWeight = 'bold';
        }
    });
});

// Функція для відображення карток (використовується на search.html)
window.renderMangaCards = (containerId, mangaList) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    mangaList.forEach(manga => {
        const card = document.createElement('a');
        card.href = `title.html?id=${manga.id}`;
        card.className = 'manga-card';
        card.innerHTML = `
            <img src="${manga.cover}" alt="${manga.title}">
            <h3>${manga.title}</h3>
            <p>? ${manga.rating}</p>
        `;
        container.appendChild(card);
    });
};

// Список тайтлів для пошуку та каталогу (заглушка)
window.mangaDatabase = [
    { id: 1, title: 'Берсерк', rating: 4.9, genre: 'сеін', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=Берсерк' },
    { id: 2, title: 'Ван Піс', rating: 4.8, genre: 'шьонен', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=Ван+Піс' },
    { id: 3, title: 'Jujutsu Kaisen', rating: 4.7, genre: 'шьонен', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=Jujutsu' },
    { id: 4, title: 'Атака Титанів', rating: 4.9, genre: 'сеін', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=Атака+Титанів' },
    { id: 5, title: 'One Punch Man', rating: 4.6, genre: 'комедія', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=One+Punch' },
    { id: 6, title: 'Tokyo Revengers', rating: 4.5, genre: 'шьонен', cover: 'https://fakeimg.pl/200x280/cccccc/333?text=Tokyo' }
];