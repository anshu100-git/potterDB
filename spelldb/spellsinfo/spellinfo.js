base_url = "https://api.potterdb.com";
//getting url from search bar
let url = window.location.href
console.log(url)

//getting id 
const spellId = url.slice(url.indexOf("=") + 1);
console.log(spellId);

//async function
async function getSpellsinfo() {

    //loader 
    const loader = document.getElementById("container");
    loader.style.display = "flex";

    const spellData = await fetch(base_url + "/v1/spells/" + spellId)
    const spellData1 = await spellData.json();
    const { data } = spellData1;
    
   const{effect,image,name,category,light,hand} = data.attributes;
    
    console.log({effect,image,name,category,light,hand})
    getSingleSpellData({effect,image,name,category,light,hand})

    console.log(data.attributes);
    loader.style.display = "none";
} getSpellsinfo()

//getSingleSpellData
function getSingleSpellData({effect,image,name,category,light,hand}) {
    //image
    const characterImage = document.getElementsByClassName("sec-1-img")[0];
    characterImage.src = image;
    characterImage.alt = name + "'s spells image";


    //name for h3
    const headName = document.getElementsByClassName("headname")[0];
    headName.innerHTML = name;

    //name
    const spellName = document.getElementsByClassName("name")[0];
    spellName.innerHTML = name;

    // //category
    const spellCategory = document.getElementsByClassName("category")[0];
    spellCategory.innerHTML = category;

 // light
    const spellLght = document.getElementsByClassName("light")[0];
    spellLght.innerHTML = light;    

    // hand
    const spellHand = document.getElementsByClassName("hand")[0];
    spellHand.innerHTML = hand;    


    //effect
    const spelleffect = document.getElementsByClassName("effect")[0];
    spelleffect.innerHTML = effect;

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



// const BASE_URL = "https://api.potterdb.com";
// async function getSpellData() {
//     const spellData = await fetch(BASE_URL+  "/v1/spells/")
//     const spellData1 = await spellData.json()
//     const{data} =  spellData1;
//     // const{effect,image,name,category,light,hand}
// console.log(data)
//     console.log(spellData)
// }getSpellData()