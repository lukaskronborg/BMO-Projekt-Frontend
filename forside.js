document.addEventListener("DOMContentLoaded", () => {

    requestAnimationFrame(() => {
        document.body.className = "visible";
    });
// Inspiration til hjulet fra: github.com/Cosaslearning/spin-wheel.git m. hjælp fra ChatGPT //
});
// Query selects til hjulet //
    const spinBtn = document.querySelector("#spinBtn");
    const wheelCanvas = document.querySelector("#spinWheel");
    const cityInput = document.querySelector("#byInput");
    const spinText = document.querySelector("#resultatText");

    // Query selects til morgen rutine //
 const sangText = document.querySelector("#sangText");
 const drikText = document.querySelector("#drikText");
 const gåturText = document.querySelector("#gåturText");
 const morgenRutine = document.querySelector("#morgenRutineBox");

    // Chart variable //
    let spinChart;

    // Bageri IDs array variable //
    let bageriIds = []

    // spinTheWheel funktion //
    const hentBagerier = () => {
        const by = cityInput.value
        if (by === "") {
            console.log("Vælg venligst en by");
            return;
        }

        morgenRutine.style.display = "none";
        sangText.textContent = "";
        drikText.textContent = "";
        gåturText.textContent = "";

        document.querySelector(".wheelPointer").style.display = "none";

        spinBtn.style.display = "none";

        spinText.textContent = "";

        fetch(`http://localhost:3000/spinTheWheel?by=${encodeURIComponent(by)}`)
            .then(response => response.json())
            .then(bagerier => {

        console.log(bagerier)
                if (bagerier.length === 0) {
                    spinText.textContent = "ERROR; ingen bagerier her :(";
                    return;
                }

                const bageriNavne = bagerier.map(bageri => {
                    return bageri.Navn;
                })

                bageriIds = bagerier.map(bageri => {
                    return bageri.bageri_id
                })

                const bageriData = bagerier.map(() => {
                    return 1;
                })

                const wheelColors = [
                    "#e2833a",
                    "#685b4e",
                    "#ff632d"
                ]

                // Sørger for man kan lave nyt spin //
                if (spinChart) {
                    spinChart.destroy();
                }


                // Hjulet //
                spinChart = new Chart(wheelCanvas, {
                    type: "pie",

                    data: {
                        labels: bageriNavne,

                        datasets: [{
                            data: bageriData,
                            backgroundColor: bageriNavne.map((_, index) => {
                                return wheelColors[index % wheelColors.length];
                            })
                        }]
                    },

                    options: {
                        animation: false,

                        responsive: true,

                        plugins: {
                            tooltip: false,
                            legend: {
                                display: false
                            },

                            datalabels: {
                                color: "#f9f3e8",
                                formatter: (value, context) => {
                                    return context.chart.data.labels[context.dataIndex];
                                },
                                font: (context) => {
                                    const name = context.chart.data.labels[context.dataIndex];

                                    return {
                                        size: name.length > 15 ? 9 :
                                            name.length > 10 ? 10 : 12,
                                        weight: "bold"
                                    };
                                },
                            textAlign: "center",

                            align: "center",
                            anchor: "center",
                            offset: 0,
                                rotation: (context) => {
                                    const arc = context.chart
                                        .getDatasetMeta(0)
                                        .data[context.dataIndex];

                                    const angle = (arc.startAngle + arc.endAngle) / 2;

                                    let degrees = angle * (180 / Math.PI);

                                    degrees = ((degrees % 360) + 360) % 360;

                                    if (degrees > 90 && degrees < 270) {
                                        degrees -= 180;
                                    }

                                    return degrees;
                                }

                            }
                        }
                    },

                    plugins: [ChartDataLabels]
                });

                document.querySelector(".wheelPointer").style.display = "block";
                spinBtn.style.display = "block";
    })
}
 hentBagerier()
 cityInput.addEventListener("change", () => {
     hentBagerier()
 })
 spinBtn.addEventListener("click", () => {

     if (!spinChart) {
         console.log("Find bagerier first!");
         return;
     }
     spinBtn.disabled = true;
     spinText.textContent = "";
     morgenRutine.style.display = "none";
     spinChart.options.animation = {
         duration: 3000,
         easing: "easeOutQuart",

         onComplete: () => {

             const arcs = spinChart.getDatasetMeta(0).data;

             const pointerAngle = -Math.PI / 2;

             let selectedIndex = -1;

             arcs.forEach((arc, index) => {

                 const angles = arc.getProps(
                     ["startAngle", "endAngle"],
                     true
                 );

                 for (let turn = -20; turn <= 20; turn++) {

                     const angle = pointerAngle + turn * Math.PI * 2;

                     if (angle >= angles.startAngle && angle < angles.endAngle) {
                         selectedIndex = index;
                         break;
                     }
                 }
             });
             if (selectedIndex !== -1) {
                 const winnerId = bageriIds[selectedIndex]
                 spinText.innerHTML = `Din morgenrutine starter hos <strong>${spinChart.data.labels[selectedIndex]}</strong>`

                 fetch(`http://localhost:3000/morgenRutine?bageri_id=${winnerId}`)
                     .then(response => response.json())
                     .then(morgenRutineResult => {
                         console.log(winnerId);

                         sangText.innerHTML = `Snup en <span class="resultatHighlight">${morgenRutineResult[0].drik}</span>, sæt <span class="resultatHighlight">${morgenRutineResult[0].sang}</span> i ørerne, og nyd en hyggelig gåtur omkring <span class="resultatHighlight">${morgenRutineResult[0].gåtur}</span>.`;

                         morgenRutine.style.display = "block";
                     })
             }
             spinBtn.disabled = false;
             spinChart.options.animation = false;
             spinChart.update("none");
         }
     };

     const randomRotations = Math.floor(Math.random() * 60) + 50;

     spinChart.options.rotation += (Math.PI * 2 * randomRotations) + (Math.random() * Math.PI * 2);

     spinChart.update();
 })


// Oste animation //

document.addEventListener("DOMContentLoaded", () => {

    const cheese = document.querySelector(".cheeseReveal");
    const junoTekst = document.querySelectorAll(".boldTekst");
    const nummer = document.querySelectorAll(".boldTekst-nummer")

    setTimeout(() => {
        cheese.classList.add("active");
        junoTekst.forEach(ord => {
            ord.classList.add("active")
        })
        nummer.forEach(ord => {
            ord.classList.add("active")
        })
    }, 500);

});