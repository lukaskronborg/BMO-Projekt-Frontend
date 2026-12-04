// Har fulgt guiden på Leafletjs.com til at lave et nyt kort
const map = L.map("map").setView([55.6761, 12.5683], 12)
L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.{ext}', {
    minZoom: 0,
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    ext: 'png'
}).addTo(map)

//Find brugerens lokation
let brugerLatitude
let brugerLongitude
navigator.geolocation.getCurrentPosition((pos)=> {
    brugerLatitude = pos.coords.latitude;
    brugerLongitude = pos.coords.longitude
    console.log("Lokation fundet:", brugerLatitude, brugerLongitude)
    const pin = L.icon({
        iconUrl: "ikoner/pin.png",
        iconSize: [60, 60]
    })
    L.marker([brugerLatitude, brugerLongitude], {icon: pin, zIndexOffset: 1000}).addTo(map)
        .bindPopup(`<h3>DIN LOKATION</h3>`)
})

// Tilføjelse af alle placeringer til kortet
const getAllBMOPlaces = () => {
    return fetch("http://localhost:3000/bmo/alle-anmeldelser")
        .then(response => response.json())
        .then(data => {
            return data
        })
}
// Tilføjelse af de 121 ikoner og medaljer
            const bolleIkon = L.icon({
                iconUrl: "ikoner/bolle.png",
                iconSize: [32, 32]
            })
            const stolIkon = L.icon({
                iconUrl: "ikoner/stol.png",
                iconSize: [32, 32]
            })
            const imposterIkon = L.icon({
                iconUrl: "ikoner/imposter-6.png",
                iconSize: [32, 32]
            })
            const lukketIkon = L.icon({
                iconUrl: "ikoner/lukket.png",
                iconSize: [80, 80]
            })
            const guldIkon = L.icon({
                iconUrl: "ikoner/guld.png",
                iconSize: [32, 32]
            })

            const sølvIkon = L.icon({
                iconUrl: "ikoner/medalje-4.png",
                iconSize: [32, 32]
            })

            const bronzeIkon = L.icon({
                iconUrl: "ikoner/medalje-3.png",
                iconSize: [32, 32]
            })
const markerLayer = L.layerGroup().addTo(map)

const markører = (data) => {
    fetch("http://localhost:3000/bmo/top3")
        .then(response => response.json())
        .then(top3 => {
            markerLayer.clearLayers()
            data.forEach((cafe) => {
                let cafeIkon = bolleIkon
                const topCafe = top3.find(
                    (top) => top.bageri_id === cafe.bageri_id
                )

                if (cafe.kategori === "Lukket") {
                    cafeIkon = lukketIkon}
                else if (topCafe && topCafe.placering == 1) {
                    cafeIkon = guldIkon}
                else if (topCafe && topCafe.placering == 2) {
                    cafeIkon = sølvIkon}
                else if (topCafe && topCafe.placering == 3) {
                    cafeIkon = bronzeIkon}
                else if (cafe.kategori === "Siddepladser") {
                    cafeIkon = stolIkon}
                else if (cafe.kategori === "Imposter") {
                    cafeIkon = imposterIkon}
                L.marker([cafe.latitude, cafe.longitude], { icon: cafeIkon }).addTo(markerLayer)
                    .bindPopup(`<h2>${cafe.Navn}</h2> <p><strong>Bydel:</strong> ${cafe.By}</p> <p><strong>BMO-score:</strong> ${cafe.BMO_Score} / 6</p> <p><strong>Kit-Score:</strong> ${cafe.KIT_Score} / 6</p> <p><strong>BMO Pris i DKK: </strong>${cafe.Pris_BMO ?? "Ukendt"}</p> <p><strong>Kit Pris i DKK:</strong> ${cafe.Pris_kit ?? "Ukendt"}</p>`)
            })

        })
}
getAllBMOPlaces().then(data => {
    markører(data)
})

//filter knappen
const filterKnap = document.querySelector("#filter-knap")
const filterPil = document.querySelector("#filter-pil")
const kortFilter = document.querySelector("#kort-filter")
filterKnap.addEventListener("click", () => {
    if (kortFilter.style.display === "grid") {
        kortFilter.style.display = "none"
        filterKnap.style.transform = "scale(1)"
        filterPil.style.transform = "rotate(0deg)"
    }
    else {
        kortFilter.style.display = "grid"
        filterKnap.style.transform = "scale(1.2)"
        filterPil.style.transform = "rotate(180deg)"
    }
})
// Selve filtrerings funktionerne
const navn = document.querySelector("#navn")
const distance = document.querySelector("#distance")
const maxBmoPris = document.querySelector("#max-bmo-pris")
const maxKitPris = document.querySelector("#max-kit-pris")
const minBmoScore = document.querySelector("#min-bmo-score")
const minKitScore = document.querySelector("#min-kit-score")
const nulstilKnap = document.querySelector("#nulstil-knap")

const filterMarkørerne = () => {
    fetch('http://localhost:3000/bmo/filters?navn=' + navn.value + '&bmo_pris=' + maxBmoPris.value + '&kit_pris=' + maxKitPris.value + '&bmo_score=' + minBmoScore.value + '&kit_score=' + minKitScore.value + '&latitude=' + brugerLatitude + '&longitude=' + brugerLongitude + '&distance=' + distance.value)
        .then(response => response.json())
        .then(filter => {
            markører(filter)
            });
}
navn.addEventListener("input", filterMarkørerne)
maxBmoPris.addEventListener("change", filterMarkørerne)
maxKitPris.addEventListener("change", filterMarkørerne)
distance.addEventListener("change", filterMarkørerne)
minKitScore.addEventListener("change", filterMarkørerne)
minBmoScore.addEventListener("change", filterMarkørerne)
nulstilKnap.addEventListener("click", () => {
    navn.value = ""
    maxBmoPris.value = ""
    maxKitPris.value = ""
    distance.value = ""
    minKitScore.value = ""
    minBmoScore.value = ""
    getAllBMOPlaces().then(data => {
        markører(data)
    })
})


