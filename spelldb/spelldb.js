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

function createSpellsCard({ image, category, name, incantation, id }) {
    const spellsCard = document.createElement("div");
    spellsCard.classList.add("spells-card");

    //image
    const spellsImage = document.createElement("img");
    spellsImage.classList.add("spells-image");
    spellsImage.src = image;
    spellsImage.alt = name + "'s spells image";

    spellsCard.appendChild(spellsImage);

    //name
    const spellsName = document.createElement("h3");
    spellsName.innerHTML = name;
    spellsName.classList.add("spells-name");
    spellsCard.appendChild(spellsName);

    //content
    const spellsContent = document.createElement("ul");
    spellsContent.classList.add("spells-content");

    //species
    const spellsIncantation = document.createElement("li");
    spellsIncantation.innerHTML = incantation;
    spellsContent.appendChild(spellsIncantation);

    //gender
    const spellsCategory = document.createElement("li");
    spellsCategory.innerHTML = category;
    spellsContent.appendChild(spellsCategory);

    spellsCard.appendChild(spellsContent);

    //btn
    const redirectionBtn = document.createElement("a");
    redirectionBtn.classList.add("redirection-btn");
    redirectionBtn.href = "spellsinfo/spellinfo.html?id=" + id;
    redirectionBtn.innerHTML = "View Spell";
    spellsCard.appendChild(redirectionBtn);

    document.getElementById("section-container").appendChild(spellsCard);

}

async function getSpellData(size) {
    const loader = document.getElementById("container");
    loader.style.display = "flex";
    const spellsData = await (await fetch(BASE_URL + "/v1/spells?page[size]=" + size)).json()
    // console.log(spellsData)
    //    const {image, name, species,gender } = characterData.data[0].attributes
    spellsData.data.forEach((spells) => {
        const { image, category, name, incantation } = spells.attributes
        const { id } = spells;
        // console.log({ id });
        createSpellsCard({ image, category, name, incantation, id });
        // console.log({ image, category, name, incantation, id });
    });
    loader.style.display = "none";
}

getSpellData(pageSize)

document.getElementById("load").addEventListener("click", () => {
    document.getElementById("section-container").innerHTML = "";
    pageSize += 20;
    getSpellData(pageSize);
    
})


const btn = document.getElementById("top");

window.addEventListener("scroll", ()=>{
    if (window.scrollY > 100){
        btn.style.display = "block";
        console.log("show")
    }else{
        btn.style.display ="none";
        console.log("hide");
    }
})

btn.addEventListener("click", ()=>{
    window.scrollTo({
        top:0,
        behaviour:"smooth"
    })
});




