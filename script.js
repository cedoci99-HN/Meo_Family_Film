let currentPage = 1;
let currentType = "latest";
let currentValue = "";

// LOAD MẶC ĐỊNH
loadLatest();

// RENDER MOVIES
function renderMovies(movies) {
    let html = "";

    movies.forEach(m => {
        html += `
            <div class="movie" onclick="goDetail('${m.slug}')">
                <img src="${m.poster_url}">
                <h3>${m.name}</h3>
            </div>
        `;
    });

    document.getElementById("movies").innerHTML = html;
    document.getElementById("page").innerText = currentPage;
}

// LOAD DATA
function loadLatest() {
    currentType = "latest";
    currentPage = 1;

    getLatest(currentPage).then(data => {
        renderMovies(data.items);
    });
}

function loadGenre(slug) {
    currentType = "genre";
    currentValue = slug;
    currentPage = 1;

    getGenre(slug, currentPage).then(data => {
        renderMovies(data.items);
    });
}

function loadCountry(slug) {
    currentType = "country";
    currentValue = slug;
    currentPage = 1;

    getCountry(slug, currentPage).then(data => {
        renderMovies(data.items);
    });
}

function loadYear(year) {
    currentType = "year";
    currentValue = year;
    currentPage = 1;

    getYear(year, currentPage).then(data => {
        renderMovies(data.items);
    });
}

// PAGINATION
function nextPage() {
    currentPage++;
    loadCurrent();
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        loadCurrent();
    }
}

function loadCurrent() {
    if (currentType === "latest") {
        getLatest(currentPage).then(data => renderMovies(data.items));
    }
    if (currentType === "genre") {
        getGenre(currentValue, currentPage).then(data => renderMovies(data.items));
    }
    if (currentType === "country") {
        getCountry(currentValue, currentPage).then(data => renderMovies(data.items));
    }
    if (currentType === "year") {
        getYear(currentValue, currentPage).then(data => renderMovies(data.items));
    }
}

// SEARCH
document.getElementById("search").addEventListener("keyup", function() {
    const keyword = this.value;

    if (keyword.length > 2) {
        searchMovie(keyword).then(data => {
            renderMovies(data.items);
        });
    }
});

// DETAIL PAGE
function goDetail(slug) {
    window.location.href = "detail.html?slug=" + slug;
}