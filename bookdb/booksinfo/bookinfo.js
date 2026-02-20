const base_url = "https://api.potterdb.com/v1/books/";

//url
let url = window.location.href;
console.log(url)

const bookId = url.slice(url.indexOf("=") + 1);
console.log(bookId);

async function getBooksData() {
    //loader
    const loader = document.getElementById("container");
    loader.style.display = "flex";


    const bookData = await fetch(base_url + bookId);
    const bookData1 = await bookData.json()
    const { data } = bookData1;
    const { author, release_date, pages, summary, title, cover, dedication } = data.attributes
    const res = data.relationships;
    const chapters = res.chapters.data
   

    getSingleBookData({ author, release_date, pages, summary, cover, title, chapters, dedication })
     loader.style.display = "none";
} getBooksData()
// IIFE - immediatly invoked function expression


function getSingleBookData({ author, release_date, pages, summary, cover, title, chapters, dedication }) {
    const bookPoster = document.getElementsByClassName("sec-1-img")[0];
    bookPoster.alt = title + "'s titles names";
    bookPoster.src = cover;
    


//title
    const bookTitle = document.getElementsByClassName("title")[0];
    bookTitle.innerHTML = title;

//release_date
    const bookReleaseDate = document.getElementsByClassName("release-date")[0];
    bookReleaseDate.innerHTML = release_date;

//pages
    const bookPages = document.getElementsByClassName("pages")[0];
    bookPages.innerHTML = pages;

//dedication
    const bookDedication = document.getElementsByClassName("dedication")[0];
    bookDedication.innerHTML =dedication;

    //author
    const bookAuthor = document.getElementsByClassName("author")[0];
    bookAuthor.innerHTML = author;

    //summary
    const movieSummary = document.getElementsByClassName("summary")[0];
    movieSummary.innerHTML = summary;








}

const bookChapters = document.getElementsByClassName("border-list")[0];

//async for chapter
async function getChatpter() {
    const chapterApi = await fetch(base_url + bookId + "/chapters");
    const chapterApi1 = await chapterApi.json()
    const { data } = chapterApi1
    

    data.forEach((chapter,index) => {

        console.log(chapter.attributes.title)
        const li = document.createElement("li");
        li.innerHTML = index+1+"."+chapter.attributes.title;
        bookChapters.append(li);

    })


} getChatpter()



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