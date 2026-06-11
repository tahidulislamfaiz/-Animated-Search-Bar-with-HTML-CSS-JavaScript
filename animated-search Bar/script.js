let searchbar = document.querySelector('.search-bar');
let srcinput = document.querySelector('.src-input');
let srcbtn = document.querySelector('.src-btn');
srcbtn.addEventListener('click', function () {
    searchbar.classList.toggle('active-src')
});

srcinput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        srcinput.value = '';
        searchbar.classList.remove('active-src');
    }
})