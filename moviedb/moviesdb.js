const BASE_URL = "https://api.potterdb.com";
const plusIcon = document.querySelector(".plus");
const plusMore = document.querySelector(".plusmore");
const sectionContainer = document.querySelector("#section-container");


let isMenuVisible = false;
plusIcon.addEventListener("click", () => {
    if (isMenuVisible == true) {
        plusMore.setAttribute("style", "display:none");
        plusIcon.innerHTML = "➕";
        isMenuVisible = false;
    }
    else {
        plusMore.setAttribute("style", "display: flex");
        plusIcon.innerHTML = "❌";
        isMenuVisible = true;
    }
})

function createMoviesCard({ rating, poster, release_date, running_time, title, id }) {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    // movie-poster
    const moviePoster = document.createElement("img");
    moviePoster.classList.add("movie-poster");
    moviePoster.src = poster;
    moviePoster.innerHTML = title + "'s poster image";
    movieCard.appendChild(moviePoster);

    //title
    const movieTitle = document.createElement("h3");
    movieTitle.innerHTML = title;
    movieTitle.classList.add("movie-title");
    movieCard.appendChild(movieTitle);

    //content
    const movieContent = document.createElement("ul");
    movieContent.classList.add("movie-content");

    // release_date
    const movieReleaseDate = document.createElement("li");
    movieReleaseDate.innerHTML = release_date;
    movieContent.appendChild(movieReleaseDate)

    // rating
    const movieRating = document.createElement("li");
    movieRating.innerHTML = rating;
    movieContent.appendChild(movieRating);

    // running_time
    const movieReleaseTime = document.createElement("li");
    movieReleaseTime.innerHTML = running_time;
    movieContent.appendChild(movieReleaseTime);

    movieCard.appendChild(movieContent);

    //btn
    const redirectionBtn = document.createElement("a");
    redirectionBtn.classList.add("redirection-btn");
    redirectionBtn.href = "moviesinfo/movieinfo.html?id=" + id;
    redirectionBtn.innerHTML = "View more";
    movieCard.appendChild(redirectionBtn)

    document.getElementById("section-container").appendChild(movieCard);
};

async function getMoviesData() {
    const loader = document.getElementById("container");
    loader.style.display = "flex";
    const moviesData = await fetch(BASE_URL + "/v1/movies")
    const moviesData1 = await moviesData.json()
    
    moviesData1.data.forEach((movies) => {
        const { rating, poster, release_date, running_time, title } = movies.attributes;
        const { id } = movies;
        createMoviesCard({ rating, poster, release_date, running_time, title, id })
        loader.style.display = "none";
        // console.log({ rating, poster, release_date, running_time, title })
    });

}

getMoviesData()


const btn = document.getElementById("top")

window.addEventListener("scroll",()=>{
    if (window.scrollY > 100){
        btn.style.display= "block";
        console.log("show")
    }else{
        btn.style.display= "none";
        console.log("hide")
    }
})
btn.addEventListener("click",()=>{
    scrollTo({
        top:0,
        behavior:"smooth"
    })
})