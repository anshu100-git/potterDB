    const BASE_URL = "https://api.potterdb.com";
    const plusIcon = document.querySelector(".plus");
    const plusMore = document.querySelector(".plusmore");
    const sectionContainer = document.querySelector("#section-container");

    let pageSize = 20;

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



    function createPotionsCard({ name, image, difficulty, effect, characteristics, id }) {
        const potionsCard = document.createElement("div");
        potionsCard.classList.add("potions-card");

        //image
        const potionsImage = document.createElement("img");
        potionsImage.classList.add("potions-image");
        potionsImage.src = image;
        potionsImage.innerHTML = name + "'s potions image";
        potionsCard.appendChild(potionsImage);

        //name
        const potionName = document.createElement("h3");
        potionName.innerHTML = name;
        potionName.classList.add("potions-name");
        potionsCard.appendChild(potionName);

        //content
        const potionsContent = document.createElement("ul");
        potionsContent.classList.add("potions-content");

        //difficulity
        const potionsDifficulty = document.createElement("li");
        potionsDifficulty.innerHTML = difficulty;
        potionsContent.appendChild(potionsDifficulty);

        //effect
        const potionsEffect = document.createElement("li");
        potionsEffect.innerHTML = effect;
        potionsContent.appendChild(potionsEffect);

        //characteristics 
        const potionsCharacterstics = document.createElement("li");
        potionsCharacterstics.innerHTML = characteristics;
        potionsContent.appendChild(potionsCharacterstics);
        console.log(characteristics)
        potionsCard.appendChild(potionsContent);

        //btn
        const redirectionBtn = document.createElement("a");
        redirectionBtn.classList.add("redirection-btn");
        redirectionBtn.href = "potionsinfo/potioninfo.html?id=" + id;
        redirectionBtn.innerHTML = "View More";
        potionsCard.appendChild(redirectionBtn);

        document.getElementById("section-container").appendChild(potionsCard);

    }

    async function getPotionData(size) {
        const loader = document.getElementById("container");
        loader.style.display = "flex";
        const potionData = await (await fetch(BASE_URL + "/v1/potions?page[size]=" + size)).json();

        potionData.data.forEach((potion) => {
            const { name, image, difficulty, effect, characteristics } = potion.attributes;
            const { id } = potion;
            
            createPotionsCard({ name, image, difficulty, effect, characteristics, id });
        });
        loader.style.display = "none";
    };
    getPotionData(pageSize)
    document.getElementById("load").addEventListener("click", () => {
        document.getElementById("section-container").innerHTML = "";
        pageSize += 20;
        getPotionData(pageSize)
    })



    //scrollbtn
    const btn = document.getElementById("top")

    //scroll hone ke bad 
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            btn.style.display = "block";
            console.log("show")
        }
        else {
            btn.style.display = "none";
            console.log("hide")
        }
    })

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    })