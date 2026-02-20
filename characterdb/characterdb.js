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

let pageSize = 20;

function createCharactersCard({ image, name, species, gender, id }) {
    const charactersCard = document.createElement("div");
    charactersCard.classList.add("characters-card");

    //image
    const charactersImage = document.createElement("img");
    charactersImage.classList.add("character-image");
    charactersImage.src = image;
    charactersImage.alt = name + "'s character image";

    charactersCard.appendChild(charactersImage);

    //name
    const characterName = document.createElement("h3");
    characterName.innerHTML = name;
    characterName.classList.add("character-name");
    charactersCard.appendChild(characterName);

    //content
    const characterContent = document.createElement("ul");
    characterContent.classList.add("character-content");

    //species
    const characterSpecies = document.createElement("li");
    characterSpecies.innerHTML = species;
    characterContent.appendChild(characterSpecies);

    //gender
    const characterGender = document.createElement("li");
    characterGender.innerHTML = gender;
    characterContent.appendChild(characterGender);

    charactersCard.appendChild(characterContent);

    //btn
    const redirectionBtn = document.createElement("a");
    redirectionBtn.classList.add("redirection-btn");
    redirectionBtn.href = "charactersinfo/characterinfo.html?id=" + id;
    redirectionBtn.innerHTML = "View Character";
    charactersCard.appendChild(redirectionBtn);
    console.log(redirectionBtn)

    document.getElementById("section-container").appendChild(charactersCard);

}

async function getCharacterData(size) {
    const loader = document.getElementById("container");
    loader.style.display = "flex";
    const characterData = await (await fetch(BASE_URL + "/v1/characters?page[size]=" + size)).json()
    console.log(characterData)
    //    const {image, name, species,gender } = characterData.data[0].attributes
    characterData.data.forEach((characters) => {
        const { image, name, species, gender } = characters.attributes
        const { id } = characters;
        createCharactersCard({ image, name, species, gender, id });
        console.log({ image, name, species, gender, id })
        console.log({})
        loader.style.display = "none";
    });

}

getCharacterData(pageSize)

document.getElementById("load").addEventListener("click", () => {
    document.getElementById("section-container").innerHTML = "";
    pageSize += 20;
    getCharacterData(40)
})

 



const btn = document.getElementById("top")

//scroll hone ke bad 
window.addEventListener("scroll" ,() => {
if(window.scrollY > 100){
    btn.style.display ="block";
    console.log("show")
}
else{
    btn.style.display = "none";
    console.log("hide")
}
})

btn.addEventListener("click", ()=>{
    window.scrollTo({
        top :0,
        behavior: "smooth"
    })
})