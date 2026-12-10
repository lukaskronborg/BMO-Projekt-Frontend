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
            resultat.innerHTML = "Din BMO-score er: " + data.bmo_score;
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

                const overskrift = document.createElement("strong");
                overskrift.innerText = `${item.sted_navn}: ${item.bmo_score}`;

                const underliste = document.createElement("ul");
                underliste.innerHTML = `
                    <li>Bolle: ${item.bolle}</li>
                    <li>Ost: ${item.ost}</li>
                    <li>Smør: ${item.smor}</li>
                `;

                li.appendChild(overskrift);
                li.appendChild(underliste);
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

                const overskrift = document.createElement("strong");
                overskrift.innerText = `${item.sted_navn}: ${item.KIT_score}`;

                const underliste = document.createElement("ul");
                underliste.innerHTML = `
                    <li>Bolle: ${item.bolle}</li>
                    <li>Ost: ${item.ost}</li>
                    <li>Smør: ${item.smor}</li>
                    <li>Sødt: ${item.sodt}</li>
                    <li>Kaffe: ${item.kaffe}</li>
                `;

                li.appendChild(overskrift);
                li.appendChild(underliste);
                liste.appendChild(li);
            });
        });
}

hentKITHistorik();
//Poll fetch (har fået hjælp fra YouTube videoer og sparret med ChatGPT)
const byerAfstemning = document.querySelector("#byer-til-afstemning")
const stemmeliste = document.querySelector("#stemmeListe")
const stemmeBekræftelse = document.querySelector("#stemme-bekræftelse")
const stemmeInformation = document.querySelector("#stemme-information")

const hentKommendeBesøg = () => {
    fetch("http://localhost:3000/kommende-besoeg")
        .then(response => response.json())
        .then(besoeg => {
            const dropDown = byerAfstemning.value
            const filtreret = besoeg.filter(bageri => {
                if (bageri.by === dropDown) {
                    return true
                }
            })
            stemmeliste.innerHTML = ""
            filtreret.forEach(bageri => {
                let hjerte = "🤎"
                let stemmeTrykketPå = ""
                const tidligereStemme = localStorage.getItem("stemme")
                if (tidligereStemme === String(bageri.id)) {
                    hjerte = "🧡"
                    stemmeTrykketPå = "aktiv-stemme"
                    stemmeBekræftelse.textContent = `Din stemme på ${bageri.navn} er registreret! 🧡`
                    stemmeInformation.textContent = "Du kan altid ændre eller fjerne din stemme."
                }
                stemmeliste.innerHTML += `<div class="hele-stemme-området ${stemmeTrykketPå}" data-id="${bageri.id}"><p>${bageri.navn}</p><span class="antal-stemmer">${bageri.stemmer}</span> <button class="hjerte-knappen">${hjerte}</button> </div>`
            })
            const hjerteKnappen = document.querySelectorAll(".hele-stemme-området")
            hjerteKnappen.forEach(knap => {
                knap.addEventListener("click", () => {
                    const id = knap.dataset.id
                    const tidligereStemme = localStorage.getItem("stemme")
                    const bageriNavn = knap.querySelector("p").textContent
                    if (tidligereStemme === null) {
                        fetch(`http://localhost:3000/stem/${id}`, {
                            method: "POST"
                        })
                            .then(response => {
                                if (response.ok) {
                                    localStorage.setItem("stemme", id)
                                    stemmeBekræftelse.textContent = `Din stemme på ${bageriNavn} er registreret! 🧡`
                                    stemmeInformation.textContent = "Du kan altid ændre eller fjerne din stemme."

                                    hentKommendeBesøg()
                                }
                            })
                    }
                    else if (tidligereStemme === id) {
                        fetch(`http://localhost:3000/stem/${id}`, {
                            method: "DELETE"
                        })
                            .then(response => {
                                if (response.ok) {
                                    localStorage.removeItem("stemme")
                                    stemmeBekræftelse.textContent = `Din stemme på ${bageriNavn} er fjernet`
                                    hentKommendeBesøg()
                                }
                            })
                    }
                    else {
                        fetch(`http://localhost:3000/stem/${tidligereStemme}`, {
                            method: "DELETE"
                        })
                            .then(response => {
                                if (response.ok) {
                                    localStorage.removeItem("stemme")
                                    fetch(`http://localhost:3000/stem/${id}`, {
                                        method: "POST"
                                    })
                                        .then(response => {
                                            if (response.ok) {
                                                localStorage.setItem("stemme", id)
                                                stemmeBekræftelse.textContent = `Din stemme på ${bageriNavn} er registreret! 🧡`
                                                stemmeInformation.textContent = "Du kan altid ændre eller fjerne din stemme."
                                                hentKommendeBesøg()
                                            }
                                        })

                                }
                            })
                    }
                })
            })

        })
}
byerAfstemning.addEventListener("change", () => {
    hentKommendeBesøg()
})
hentKommendeBesøg()

//Fetch ny anbefaling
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