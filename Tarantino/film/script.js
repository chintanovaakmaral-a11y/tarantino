 function searchMovies() {
    var input = document.getElementById('film-info');
    var filter = input.value.toUpperCase();
    var films = document.querySelectorAll('.film a');

    films.forEach(function(film) {
      var title = film.getAttribute('data-title').toUpperCase();
      if (title.indexOf(filter) > -1) {
        film.style.display = '';
      } else {
        film.style.display = 'none';
      }
    });
  }

function filterMovies(genre) {
  const films = document.querySelectorAll('.film a');

  films.forEach(film => {
    const genres = film.getAttribute('data-genres').toLowerCase().split(', ');
    if (genres.includes(genre.toLowerCase())) {
      film.style.display = 'block';
    } else {
      film.style.display = 'none';
    }
  });
}


