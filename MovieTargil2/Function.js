export function init() {
    let p = document.querySelector('#time');
    let count = 0;
    setInterval(() => {
        count++;
        p.innerHTML = count;
    }, 1000);
}



export function showAllMovies() {

    fetch('http://localhost:5250/api/Movies', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            console.log('All movies --> ', data);
            renderMovies(data);
        })
        .catch(err => console.error(err));
}

function renderMovies(arr) {
    let div = document.querySelector("#movies_list");
    div.innerHTML = "";

    arr.forEach(m => {
        div.innerHTML += `
            <div class="card">
                <strong>${m.title}</strong> <br/>
                Rating: ${m.rating} <br/>
                Duration: ${m.duration} min
            </div>
        `;
    });
}



export function addToWish() {

    let id = document.querySelector('#wish_movie_id').value;

    fetch(`http://localhost:5250/api/Movies/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(movieData => {

            fetch('http://localhost:5250/api/Movies/wishlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(movieData)
            })
                .then(res => res.json())
                .then(updated => {
                    console.log("WishList updated --> ", updated);
                    renderWishList(updated);
                })
                .catch(err => console.error(err));

        })
        .catch(err => console.error(err));
}

function renderWishList(arr) {
    let div = document.querySelector("#wishlist");
    div.innerHTML = "";

    arr.forEach(m => {
        div.innerHTML += `
            <div class="card">
                <strong>${m.title}</strong> <br/>
                Rating: ${m.rating}
            </div>
        `;
    });
}



export function filterByRating() {

    let rating = document.querySelector('#rating_input').value;

    fetch(`http://localhost:5250/api/Movies/rating/${rating}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            console.log('Filter by rating --> ', data);
            renderRating(data);
        })
        .catch(err => console.error(err));
}

function renderRating(arr) {
    let div = document.querySelector("#rating_results");
    div.innerHTML = "";

    arr.forEach(m => {
        div.innerHTML += `
            <div class="card">
                ${m.title} — ⭐ ${m.rating}
            </div>
        `;
    });
}



export function filterByDuration() {

    let max = document.querySelector('#duration_input').value;

    fetch(`http://localhost:5250/api/Movies/duration?max=${max}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            console.log('Filter by duration --> ', data);
            renderDuration(data);
        })
        .catch(err => console.error(err));
}

function renderDuration(arr) {
    let div = document.querySelector("#duration_results");
    div.innerHTML = "";

    arr.forEach(m => {
        div.innerHTML += `
            <div class="card">
                ${m.title} — ⏱ ${m.duration} min
            </div>
        `;
    });
}



export function loadWishList() {

    fetch('http://localhost:5250/api/Movies/wishlist', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            console.log("Wish List --> ", data);
            renderWishList(data);
        })
        .catch(err => console.error(err));
}
