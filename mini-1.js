let availableMovies = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Oppenheimer"];

function bookMovie(movieName) {
  if (availableMovies.includes(movieName)) {
    console.log(`Ticket booked for "${movieName}"`);
  } else {
    console.log(`Movie not available: "${movieName}"`);
  }
}

bookMovie("Dune");           
bookMovie("Avatar");         
