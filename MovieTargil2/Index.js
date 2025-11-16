import {
    init,
    showAllMovies,
    addToWish,
    filterByRating,
    filterByDuration,
    loadWishList
} from "./Functions.js";

init();

document.querySelector('#btn_showAll')
    .addEventListener('click', showAllMovies);

document.querySelector('#btn_addToWish')
    .addEventListener('click', addToWish);

document.querySelector('#btn_filterRating')
    .addEventListener('click', filterByRating);

document.querySelector('#btn_filterDuration')
    .addEventListener('click', filterByDuration);

document.querySelector('#btn_loadWish')
    .addEventListener('click', loadWishList);


