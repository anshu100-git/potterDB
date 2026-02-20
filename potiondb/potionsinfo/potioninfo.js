const BASE_URL = "https://api.potterdb.com";
const url = window.location.href
console.log(url)

//getting id 
const potionId = url.slice(url.indexOf("=") + 1);
console.log(potionId);

async function getPotionData() {

    //loader 
    const loader = document.getElementById("container");
    loader.style.display = "flex";

    const potionData = await fetch(BASE_URL + "/v1/potions/" + potionId)
    const potionData1 = await potionData.json()
    const { data } = potionData1;
    console.log(data.attributes)
    const { effect, difficulty, characteristics, name, ingredients, image } = data.attributes;
    console.log(characteristics)

    getSinglePotionData({ effect, difficulty, characteristics, name, ingredients, image })

    console.log("hello")

    // console.log({ effect, difficulty, characteristics, name, ingredients, image })
    loader.style.display = "none";
} getPotionData()

function getSinglePotionData({ effect, difficulty, characteristics, name, ingredients, image }) {
    //image
    const potionImage = document.getElementsByClassName("sec-1-img")[0];
    potionImage.src = image;
    potionImage.alt = name + "'s potion image";

    //name for h1
    const headName = document.getElementsByClassName("headname")[0];
    headName.innerHTML = name;

    //name
    const potionName = document.getElementsByClassName("name")[0];
    potionName.innerHTML = name;

    //difficulty
    const potionDifficulty = document.getElementsByClassName("difficulty")[0];
    potionDifficulty.innerHTML = difficulty;

    //effect
    const potionEffect = document.getElementsByClassName("effect")[0];
    potionEffect.innerHTML = effect;

    console.log(ingredients);


    // ingredients
    const potionIngredients = document.getElementsByClassName("ingredients")[0];
    console.log(ingredients)
    if (ingredients) {

        ingredients.split(",").forEach((composer) => {

            const li = document.createElement("li");
            li.innerHTML = composer.trim();
            potionIngredients.append(li);
        })

    } else {

        const li = document.createElement("li");
        li.innerHTML = "Don't have ingredients";
        potionIngredients.append(li);
    }

    // 

    const potionCharacteristics = document.getElementsByClassName("characteristics")[0];
    if (characteristics) {
        characteristics.split(",").forEach((producer) => {
            const li = document.createElement("li");
            li.innerHTML = producer.trim();
            potionCharacteristics.append(li);
        })

    } else {
        const li = document.createElement("li");
        li.innerHTML = "don't have characterstics"
        potionCharacteristics.append(li);
    }
}
const arrow = document.querySelector(".border-list");

let isvisible = false;
let accordionState = [false, false];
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