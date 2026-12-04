document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener("input", function () {
        if (Number(this.value) > 6) this.value = 6;
        if (Number(this.value) < 0 && this.value !== "") this.value = 0;
    });
});


//Fetch BMO score
const BMOscoreBtn = document.querySelector("#beregnBMObtn");

BMOscoreBtn.addEventListener("click", function() {
    const stedNavn = document.querySelector("#StedBMO").value;
    const bolle = document.querySelector("#Bolle").value;
    const ost = document.querySelector("#Ost").value;
    const smor = document.querySelector("#Smør").value;

    fetch("http://localhost:3000/nyBMOscore", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            sted_navn: stedNavn,
            bolle: Number(bolle),
            ost: Number(ost),
            smor: Number(smor)
        })
    })
        .then(response => response.json())
        .then(data => {
            const resultat = document.querySelector("#resultat");
            resultat.innerText = "Din BMO-score er: " + data.bmo_score;
            hentBMOHistorik();
        });
});

function hentBMOHistorik() {
    fetch("http://localhost:3000/bmoScores")
        .then(response => response.json())
        .then(scores => {
            const liste = document.querySelector("#bmoHistorik");
            liste.innerHTML = "";

            scores.forEach(item => {
                const li = document.createElement("li");
                li.innerText = `${item.sted_navn} – Score: ${item.bmo_score} (Bolle: ${item.bolle}, Ost: ${item.ost}, Smør: ${item.smor})`;
                liste.appendChild(li);
            });
        });
}

hentBMOHistorik();


//Fetch KIT score
const KITscoreBtn = document.querySelector("#beregnKITbtn");

KITscoreBtn.addEventListener("click", function() {
    const stedNavn = document.querySelector("#StedBMO2").value;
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
            sted_navn: stedNavn,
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
            hentKITHistorik();
        });
});

function hentKITHistorik() {
    fetch("http://localhost:3000/KITScores")
        .then(response => response.json())
        .then(scores => {
            const liste = document.querySelector("#KITHistorik");
            liste.innerHTML = "";

            scores.forEach(item => {
                const li = document.createElement("li");
                li.innerText = `${item.sted_navn} – Score: ${item.KIT_score} (Bolle: ${item.bolle}, Ost: ${item.ost}, Smør: ${item.smor}, Sødt: ${item.sodt}, Kaffe: ${item.kaffe})`;
                liste.appendChild(li);
            });
        });
}

hentKITHistorik();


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