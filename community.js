//Fetch BMO score
const BMOscoreBtn = document.querySelector("#beregnBMObtn");

BMOscoreBtn.addEventListener("click", function() {
    const bolle = document.querySelector("#Bolle").value;
    const ost = document.querySelector("#Ost").value;
    const smor = document.querySelector("#Smør").value;

    fetch("http://localhost:3000/nyBMOscore", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            bolle: Number(bolle),
            ost: Number(ost),
            smor: Number(smor)
        })
    })
        .then(response => response.json())
        .then(data => {
            const resultat = document.querySelector("#resultat");
            resultat.innerText = "Din BMO-score er: " + data.bmo_score;
        });
});

//Fetch KIT score
const KITscoreBtn = document.querySelector("#beregnKITbtn");

KITscoreBtn.addEventListener("click", function() {
    const bolle = document.querySelector("#Bolle2").value;
    const ost = document.querySelector("#Ost2").value;
    const smor = document.querySelector("#Smør2").value;
    const sodt = document.querySelector("#Sødt").value;
    const kaffe = document.querySelector("#Kaffe").value;

    fetch("http://localhost:3000/nyKITscore", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            bolle: Number(bolle),
            ost: Number(ost),
            smor: Number(smor),
            sodt: Number(sodt),
            kaffe: Number(kaffe)
        })
    })
        .then(response => response.json())
        .then(data => {
            const resultat = document.querySelector("#resultat2");
            resultat.innerText = "Din KIT-score er: " + data.kit_score;
        });
});


//Fetch ny anbefalingg
const anbefalingKnap = document.querySelector("#sendAnbefalingBtn");

anbefalingKnap.addEventListener("click", function() {
    const navn = document.querySelector("#navn").value;
    const by = document.querySelector("#by").value;
    const kommentar = document.querySelector("#kommentar").value;

    fetch("http://localhost:3000/nyAnbefaling/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            navn: navn,
            by: by,
            kommentar: kommentar
        })
    })
        .then(response => response.text())
        .then(data => {
            const resultat = document.querySelector("#anbefalingResultat");
            resultat.innerText = data;
        });
});