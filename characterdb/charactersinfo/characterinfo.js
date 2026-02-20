base_url = "https://api.potterdb.com";
//getting url from search bar
let url = window.location.href
console.log(url)

//getting id 
const characterId = url.slice(url.indexOf("=") + 1);
console.log(characterId);

//async function
async function getCharactersinfo() {

    //loader 
    const loader = document.getElementById("container");
    loader.style.display = "flex";

    const characterData = await fetch(base_url + "/v1/characters/" + characterId)
    const characterData1 = await characterData.json();
    const { data } = characterData1;
    const { image, born, died, eye_color, family_members, gender, hair_color, name, nationality, blood_status, species, house } = data.attributes;
    console.log({ image, born, died, eye_color, family_members, gender, hair_color, name, nationality, blood_status, species, house })
    getSingleCharacterData({ image, born, died, eye_color, family_members, gender, hair_color, name, nationality, blood_status, species, house })

    console.log(data.attributes);
    loader.style.display = "none";
} getCharactersinfo()

//getSingleCharacterData
function getSingleCharacterData({ image, born, died, eye_color, family_members, gender, hair_color, name, nationality, blood_status, species, house }) {
    //image
    const characterImage = document.getElementsByClassName("sec-1-img")[0];
    characterImage.src = image;
    characterImage.alt = name + "'s character image";
    

    //name for h3
    const headName = document.getElementsByClassName("headname")[0];
    headName.innerHTML = name;

    //name
    const characterName = document.getElementsByClassName("name")[0];
    characterName.innerHTML = name;

    //born
    const characterBorn = document.getElementsByClassName("born")[0];
    characterBorn.innerHTML = born;

    //family_members
    const characterFamilyMember = document.getElementsByClassName("family_members")[0];
    characterFamilyMember.innerHTML = family_members;

    //gender
    const characterGender = document.getElementsByClassName("gender")[0];
    characterGender.innerHTML = gender;

    //eye_color
    const characterEyeColor = document.getElementsByClassName("eye_color");
    characterEyeColor.innerHTML = eye_color;

    // died
    const characterDied = document.getElementsByClassName("died")[0];
    characterDied.innerHTML = died;

    //hair_color
    const characterHairColor = document.getElementsByClassName("hair_color")[0];
    characterHairColor.innerHTML = hair_color;

    //nationality
    const characterNationality = document.getElementsByClassName("nationality")[0];
    characterNationality.innerHTML = nationality;

    //blood_status
    const characterBloodStatus = document.getElementsByClassName("blood_status")[0];
    characterBloodStatus.innerHTML = blood_status;

    //species
    const characterSpecies = document.getElementsByClassName("species")[0];
    characterSpecies.innerHTML = species;

    //house
    const characterHouse = document.getElementsByClassName("house")[0];
    characterHouse.innerHTML = house;
}
//for plus icon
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


// for arrow rotation
const arrow = document.querySelector(".border-list");
let isvisible = false;
function arrowdown(icon) {
    const arrow = icon.closest(".border-in").querySelector(".border-list");

    if (isvisible == true) {
        arrow.style.display = "none";
        icon.style.transform = "rotate(0deg)";
        isvisible = false;
    }
    else {
        arrow.style.display = "flex";
        icon.style.transform = "rotate(90deg)";
        isvisible = true;
    }

}