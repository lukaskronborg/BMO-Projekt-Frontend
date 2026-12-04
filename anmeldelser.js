// fetch af alle anmeldelser
const hentAnmeldelser = () => {
    return fetch("http://localhost:3000/instaPosts")
        .then(response => response.json())
}

//vis dem alle
const visAnmeldelser = (instaResults) => {
    const postList = document.querySelector("#instaPostsListe");
    postList.innerHTML = ""

    for (let i = 0; i < instaResults.length; i++) {
            const instaObjects = document.createElement("li");
            instaObjects.classList.add("instaPost");
            instaObjects.innerText = instaResults[i].Navn;

            const instaImg = document.createElement("img");
            instaImg.src = instaResults[i].InstagramImageURL;
            instaObjects.appendChild(instaImg);
            instaObjects.style.cursor = "pointer";

            postList.appendChild(instaObjects);
            instaImg.addEventListener("click", () => {
                console.log("Image clicked!");
                console.log(instaResults[i]);

                const modal = document.querySelector("#instaModal")

                    const modalImg = document.querySelector("#modalImage");
                modalImg.src = instaResults[i].InstagramImageURL

                const modalName = document.querySelector("#modalName");
                const modalBmo = document.querySelector("#modalBmoScore");
                const modalKit = document.querySelector("#modalKitScore");
                const modalCap = document.querySelector("#modalCaption");
                const modalLink = document.querySelector("#modalInstagramLink");

                modalName.textContent = instaResults[i].Navn
                modalBmo.textContent = "BMO Score: " + instaResults[i].BMO_Score + " / 6"
                modalKit.textContent = "KIT Score: " + instaResults[i].KIT_Score + " / 6"
                modalCap.textContent = "Anmeldelse:"
                modalCap.textContent = instaResults[i].InstagramCaption
                modalLink.href = instaResults[i].Link

                modal.style.display = "flex";
            })
        }
};
hentAnmeldelser().then(data => {
    visAnmeldelser(data)
})

//Lukning af modal
const modal = document.querySelector("#instaModal");
const closeModal = document.querySelector("#closeModal");

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

//input søge felt
const inputFelt = document.querySelector("#søg-input")
const resultat = document.querySelector("#resultat-af-søgning")
const filtrerNavne = () => {
    fetch('http://localhost:3000/bmo/filters?navn=' + inputFelt.value)
        .then(response => response.json())
        .then(filter => {
            visAnmeldelser(filter)
            if (filter.length > 0) {
                resultat.textContent = filter.length + " anmeldelser fundet"
            } else {
                resultat.textContent = "Ingen anmeldelser fundet"
            }
        });
}

inputFelt.addEventListener("input", filtrerNavne)
