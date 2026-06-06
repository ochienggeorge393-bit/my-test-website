const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', function(e) {
    const filter = e.target.value.toLowerCase();
    const cakes = document.querySelectorAll('.cake');
    cakes.forEach(cake => {
        const text = cake.textContent.toLowerCase();
        if (text.includes(filter)) {
            cake.style.display = '';
        } else {
            cake.style.display = 'none';
        }
    });
});
