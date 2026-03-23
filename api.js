const BASE = "https://phim.nguonc.com/api";

function getLatest(page = 1) {
    return fetch(`${BASE}/films/phim-moi-cap-nhat?page=${page}`)
        .then(res => res.json());
}

function getGenre(slug, page = 1) {
    return fetch(`${BASE}/films/the-loai/${slug}?page=${page}`)
        .then(res => res.json());
}

function getCountry(slug, page = 1) {
    return fetch(`${BASE}/films/quoc-gia/${slug}?page=${page}`)
        .then(res => res.json());
}

function getYear(year, page = 1) {
    return fetch(`${BASE}/films/nam-phat-hanh/${year}?page=${page}`)
        .then(res => res.json());
}

function searchMovie(keyword) {
    return fetch(`${BASE}/films/search?keyword=${keyword}`)
        .then(res => res.json());
}

function getDetail(slug) {
    return fetch(`${BASE}/film/${slug}`)
        .then(res => res.json());
}