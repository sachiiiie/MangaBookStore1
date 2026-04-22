
const mangaDatabase = [
    { id: 1, title: "Берсерк", rating: 4.9, genre: "сейнен", status: "ongoing", cover: "images/berserk.webp", description: "Історія про Гатса, чорного мечника, що шукає помсти." },
    { id: 2, title: "Ван Піс", rating: 4.8, genre: "шьонен", status: "ongoing", cover: "images/One_piec.jpg", description: "Пригоди піратів у пошуках скарбу Ван Піс." },
    { id: 3, title: "Дзюдзюцу Кайсен", rating: 4.7, genre: "шьонен", status: "ongoing", cover: "images/jujutsu.webp", description: "Юдзі Ітадорі бореться з прокляттями." },
    { id: 4, title: "Атака Титанів", rating: 4.9, genre: "сейнен", status: "completed", cover: "images/attack.png", description: "Людство бореться за виживання проти велетнів-титанів." },
    { id: 5, title: "Ванпанчмен", rating: 4.6, genre: "комедія", status: "ongoing", cover: "images/onepunchman.jfif", description: "Сайтама — герой, що перемагає будь-якого ворога одним ударом." },
    { id: 6, title: "Токійські месники", rating: 4.5, genre: "шьонен", status: "completed", cover: "images/tokyorev.jpg", description: "Такемічі подорожує в часі, щоб врятувати своїх друзів." },
    { id: 7, title: "Людина-бензопила", rating: 4.8, genre: "сейнен", status: "ongoing", cover: "images/chainsaw-man.jpg", description: "Денджі стає гібридом людини та бензопили." },
    { id: 8, title: "Соло Левелінг", rating: 4.9, genre: "пригоди", status: "ongoing", cover: "images/sololeveling.jfif", description: "Слабкий мисливець отримує унікальну здібність прокачуватися." },
    { id: 9, title: "Моя геройська академія", rating: 4.7, genre: "шьонен", status: "ongoing", cover: "images/myheroacademia.jpg", description: "Світ, де майже всі мають суперздібності." },
    { id: 10, title: "Сага про Вінланд", rating: 4.9, genre: "історичний", status: "ongoing", cover: "images/vinland.jpg", description: "Вікінг Торфінн шукає рай на землі." },
    { id: 11, title: "Кайдзю №8", rating: 4.6, genre: "шьонен", status: "ongoing", cover: "images/kaiju.jpg", description: "Прибиральник стає кайдзю, щоб боротися з монстрами." },
    { id: 12, title: "Дандадан", rating: 4.8, genre: "комедія", status: "ongoing", cover: "images/Dandadan.jpg", description: "Паранормальні пригоди підлітків." },
    { id: 13, title: "Фрірен", rating: 4.9, genre: "фентезі", status: "ongoing", cover: "images/Frieren.webp", description: "Ельфійка-маг подорожує світом після перемоги над королем демонів." },
    { id: 14, title: "Оші но Ко", rating: 4.7, genre: "драма", status: "ongoing", cover: "images/oshinoko.jpg", description: "Переродження в дітей знаменитої ідолки." },
    { id: 15, title: "Шпигун x Родина", rating: 4.8, genre: "комедія", status: "ongoing", cover: "images/spyfamily.webp", description: "Шпигун створює фальшиву сім'ю для місії." },
    { id: 16, title: "Убивця Демонів", rating: 4.8, genre: "шьонен", status: "completed", cover: "images/demonslayer.webp", description: "Танджіро бореться з демонами, щоб врятувати сестру." },
    { id: 17, title: "Наруто", rating: 4.7, genre: "шьонен", status: "completed", cover: "images/Naruto.webp", description: "Шлях ніндзя до визнання." },
    { id: 18, title: "Бліч", rating: 4.6, genre: "шьонен", status: "completed", cover: "images/Bleach.png", description: "Ічіго Куросакі стає сініґамі." }
];


function getBookmarks() {
    try {
        const bookmarks = localStorage.getItem('mbs_bookmarks');
        return bookmarks ? JSON.parse(bookmarks) : [];
    } catch {
        return [];
    }
}

function saveBookmarks(bookmarks) {
    localStorage.setItem('mbs_bookmarks', JSON.stringify(bookmarks));
}

function addBookmark(mangaId) {
    let bookmarks = getBookmarks();
    if (!bookmarks.includes(mangaId)) {
        bookmarks.push(mangaId);
        saveBookmarks(bookmarks);
        alert(' Мангу додано до закладок!');
    } else {
        alert(' Ця манга вже у закладках.');
    }
}

function removeBookmark(mangaId) {
    let bookmarks = getBookmarks();
    const index = bookmarks.indexOf(mangaId);
    if (index > -1) {
        if (confirm('Ви впевнені, що хочете видалити цю мангу з закладок?')) {
            bookmarks.splice(index, 1);
            saveBookmarks(bookmarks);
            alert(' Мангу видалено з закладок.');
            return true;
        }
    }
    return false;
}

function isBookmarked(mangaId) {
    return getBookmarks().includes(mangaId);
}


function createMangaCard(manga, showBookmarkBtn = false) {
    const card = document.createElement('a');
    card.href = `title.html?id=${manga.id}`;
    card.className = 'manga-card';
    card.innerHTML = `
        <div class="card-cover">
            <img src="${manga.cover}" alt="${manga.title}">
        </div>
        <div class="card-info">
            <h3>${manga.title}</h3>
            <p>⭐ ${manga.rating}</p>
            <span class="rating">${manga.genre}</span>
        </div>
    `;

    if (showBookmarkBtn) {
        const bookmarkBtn = document.createElement('button');
        bookmarkBtn.className = 'btn-outline';
        bookmarkBtn.style.marginTop = '8px';
        bookmarkBtn.style.width = '100%';
        bookmarkBtn.textContent = isBookmarked(manga.id) ? '★ У закладках' : '☆ Додати в закладки';
        bookmarkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (isBookmarked(manga.id)) {
                if (removeBookmark(manga.id)) {
                    bookmarkBtn.textContent = '☆ Додати в закладки';
                }
            } else {
                addBookmark(manga.id);
                bookmarkBtn.textContent = '★ У закладках';
            }
        });
        card.appendChild(bookmarkBtn);
    }
    return card;
}

function renderMangaGrid(containerId, mangaArray, showBookmarkBtn = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    mangaArray.forEach(manga => {
        container.appendChild(createMangaCard(manga, showBookmarkBtn));
    });
}


function filterManga(mangaList, filters) {
    return mangaList.filter(manga => {
        if (filters.genre && filters.genre !== 'all' && manga.genre !== filters.genre) return false;
        if (filters.status && filters.status !== 'all' && manga.status !== filters.status) return false;
        if (filters.search) {
            const query = filters.search.toLowerCase();
            if (!manga.title.toLowerCase().includes(query)) return false;
        }
        return true;
    });
}

function sortManga(mangaList, sortBy) {
    const sorted = [...mangaList];
    switch (sortBy) {
        case 'rating-desc':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'rating-asc':
            sorted.sort((a, b) => a.rating - b.rating);
            break;
        case 'title-asc':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'title-desc':
            sorted.sort((a, b) => b.title.localeCompare(a.title));
            break;
        default:
            break;
    }
    return sorted;
}


function getUrlParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}


document.addEventListener('DOMContentLoaded', () => {
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const menuLinks = document.querySelectorAll('.main-nav a');
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
                }
            }
        });
    }
});


window.mangaDatabase = mangaDatabase;
window.filterManga = filterManga;
window.sortManga = sortManga;
window.renderMangaGrid = renderMangaGrid;
window.addBookmark = addBookmark;
window.removeBookmark = removeBookmark;
window.isBookmarked = isBookmarked;
window.getBookmarks = getBookmarks;
window.getUrlParameter = getUrlParameter;