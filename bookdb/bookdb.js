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

function createMovieCard({ author, cover, title, pages, release_date, id }) {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    // cover image
    const movieCover = document.createElement("img");
    movieCover.classList.add("movie-cover");
    movieCover.src = cover;
    movieCover.alt = title + "'s cover image";
    movieCard.appendChild(movieCover);

    // title
    const movieTitle = document.createElement("h3");
    movieTitle.classList.add("movie-title");
    movieTitle.innerText = title;
    movieCard.appendChild(movieTitle);

    // content
    const movieContent = document.createElement("ul");
    movieTitle.classList.add("movie-content");

    //   release data
    const releaseDateLi = document.createElement("li");
    releaseDateLi.innerText = release_date;
    movieContent.appendChild(releaseDateLi);
    //   pages count
    const pagesLi = document.createElement("li");
    pagesLi.innerText = pages;
    movieContent.appendChild(pagesLi);
    //   author
    const authorLi = document.createElement("li");
    authorLi.innerText = author;
    movieContent.appendChild(authorLi);

    movieCard.appendChild(movieContent);

    //   btn
    const redirectionBtn = document.createElement("a");
    redirectionBtn.classList.add("redirection-btn");
    redirectionBtn.href = "booksinfo/bookinfo.html?id=" + id;
    redirectionBtn.innerHTML = "View Book";
    movieCard.appendChild(redirectionBtn);

    document.getElementById("section-container").appendChild(movieCard);
}

(async function getBooksData() {
    const loader = document.getElementById("container");
    loader.style.display = "flex";

    let booksData = await fetch(BASE_URL + "/v1/books");
    booksData = await booksData.json();

    //   const data = (await (await fetch(BASE_URL + "/v1/books")).json());
    console.log(booksData.data); //array of objects
    console.log(booksData.links); // object - self, current
    console.log(booksData.meta); // object - copyright, generated_at, pagination

    booksData.data.forEach((book) => {
        const { author, cover, title, pages, release_date } = book.attributes;
        const { id } = book;
        console.log({id})

        createMovieCard({ author, cover, title, pages, release_date, id });
    });
    loader.style.display = "none";
})();

// booksData.data[0].attributes = {author,cover,title,releaseDate, pages}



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