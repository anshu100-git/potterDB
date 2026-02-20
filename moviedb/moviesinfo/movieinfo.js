const base_url = "https://api.potterdb.com";
let url = window.location.href;
console.log(url)

const movieId = url.slice(url.indexOf("=") + 1);
console.log(movieId);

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


async function getMovieData() {
    const loader = document.getElementById("container");
    loader.style.display = "flex";

    const movieData = await fetch(base_url + "/v1/movies/" + movieId);
    const movieData1 = await movieData.json()
    const { data } = movieData1;
    const { poster, release_date, box_office, cinematographers, budget, editors, music_composers, title, screenwriters, producers, rating, summary, directors } = data.attributes;
    console.log({ poster, release_date, box_office, cinematographers, budget, editors, music_composers, title, screenwriters, producers, rating, summary, directors })
    getSingleMovieData({ poster, release_date, box_office, cinematographers, budget, editors, music_composers, title, screenwriters, producers, rating, summary, directors })

    loader.style.display = "none";

    console.log(data)

} getMovieData()
// async function getMovieData() {
//     const movieData = await fetch(base_url + "/v1/movies/" + movieId);
//     const movieData1 = await movieData.json()
//     const { data } = movieData1;
//     console.log(data)
// } getMovieData()
//IIFE - immediatly invoked function expression

function getSingleMovieData({ poster, release_date, box_office, cinematographers, budget, editors, music_composers, title, screenwriters, producers, rating, summary, directors }) {
    const moviePoster = document.getElementsByClassName("sec-1-img")[0];
    moviePoster.src = poster;
    console.log(moviePoster)

    const movieTitle = document.getElementsByClassName("title")[0];
    movieTitle.innerHTML = title;

    const movieReleaseDate = document.getElementsByClassName("release-date")[0];
    movieReleaseDate.innerHTML = release_date;

    const movieBudget = document.getElementsByClassName("budget")[0];
    movieBudget.innerHTML = budget;

    const movieBoxOffice = document.getElementsByClassName("box-office")[0];
    movieBoxOffice.innerHTML = box_office;

    const movieSummary = document.getElementsByClassName("summary")[0];
    movieSummary.innerHTML = summary;

    const movieRating = document.getElementsByClassName("rating")[0];
    movieRating.innerHTML = rating;

    const movieCinematographers = document.getElementsByClassName("cinematographers")[0];
    movieCinematographers.innerHTML = cinematographers;

    const movieEditors = document.getElementsByClassName("editors")[0];
    movieEditors.innerHTML = editors;

    const movieMusicComposers = document.getElementsByClassName("music_composers")[0];
    music_composers.forEach((composer) => {
        const li = document.createElement("li");
        li.innerHTML = composer;
        movieMusicComposers.append(li);

    })

    const movieScreenWriters = document.getElementsByClassName("screenwriters")[0];
    movieScreenWriters.innerHTML = screenwriters;

    const movieProducers = document.getElementsByClassName("producers")[0];
    producers.forEach((producer) => {
        const li = document.createElement("li");
        li.innerHTML = producer;
        movieProducers.append(li);
    })
    // movieProducers.innerHTML = producers;

    const movieDirectors = document.getElementsByClassName("directors")[0];
    movieDirectors.innerHTML = directors;
}


const arrow = document.querySelector(".border-list");

let isvisible = false;
let accordionState = [false, false, false, false, false, false];
function arrowdown(icon) {
    const arrow = icon.closest(".border-in").querySelector(".border-list");
    let currentIconIndex = null;
    const icons = document.querySelectorAll(".anshu");
    icons.forEach((i, idx) => i == icon && (currentIconIndex = idx))
    console.log(icon)
    console.log(currentIconIndex)

    if (accordionState[currentIconIndex] == true) {
        arrow.style.display = "none";
        icon.style.transform = "rotate(0deg)";


        accordionState[currentIconIndex] = false;
    } else {
        arrow.style.display = "flex";
        accordionState[currentIconIndex] = true;
        icon.style.transform = "rotate(90deg)";

    }
}



btn =document.getElementById("top")

window.addEventListener("scroll",()=>{
    if(window.scrollY > 100){
        btn.style.display ="block";
        console.log("show")
    }else{
        btn.style.display = "none"
    }
})

btn.addEventListener("click",()=>{
    scrollTo({
        top:0,
        behavior:"smooth"
    })
})