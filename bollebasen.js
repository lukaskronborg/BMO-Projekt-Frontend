
fetch("http://localhost:3000/top5")
.then(response => response.json())
.then(top5 => {
    const names = top5.map(bollemedost => bollemedost.navn)
    const bmoScore = top5.map(bollemedost => Number(bollemedost.BMO_Score))
    const chartElement = document.querySelector('#top5BMO-chart')

    new Chart(chartElement, {
        type: 'bar',
        data: {
            labels: names,
            datasets: [{
                label: 'BMO-score',

                data: bmoScore,
                backgroundColor: '#685b4e',
                hoverBackgroundColor: '#ff632d'
            }],
            },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 6,
                    ticks: {
                        stepSize: 0.5
                    }
                }
            }
        }
        }
    );
})



fetch("http://localhost:3000/top3/kitscore")
    .then(response => response.json())
    .then(top3 => {
        const names2 = top3.map(bollemedost => bollemedost.navn)
        const kitScore = top3.map(bollemedost => Number(bollemedost.kit_score))
        const chartElement = document.querySelector('#top3Kit-chart')

        new Chart(chartElement, {
            type: 'bar',
            data: {
                labels: names2,
                datasets: [{
                    label: 'KIT-score',
                    data: kitScore,
                    backgroundColor: '#685b4e',
                    hoverBackgroundColor: '#ff632d'
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 6,
                        ticks: {
                            stepSize: 0.5
                        }
                    }
                }
            }
        });
    })




fetch("http://localhost:3000/ostetype")
    .then(response => response.json())
    .then(top5ost => {
        const osteNavn = top5ost.map(bollemedost => bollemedost.oste_type)
        const antal = top5ost.map(bollemedost => Number(bollemedost.antal))
        const chartElement = document.querySelector('#osteType-chart')

        new Chart(chartElement, {
            type: 'bar',
            data: {
                labels: osteNavn,
                datasets: [{
                    label: 'Ostetyper',
                    data: antal,
                    backgroundColor: '#685b4e',
                    hoverBackgroundColor: '#ff632d'
                }]
            },
            options: {
                scales: {
                    x: {
                        ticks: {
                            font: {
                                size: 10},
                        }
                    }
                }
            }
        });
    })


const bydelInput = document.querySelector('#topbydel')
const button = document.querySelector('#bydel-button')
const bydelChart = document.querySelector('#top5bydel-chart')
const bydelTitle = document.querySelector('#bydel-title')
let myBydelChart

function displayGraph() {
    const by = bydelInput.value.trim()
    bydelTitle.textContent = by.toUpperCase()



fetch("http://localhost:3000/top5/bydel/" + by)
    .then(response => response.json())
    .then(top5bydel => {
        const bydelNavn = top5bydel.map(bollemedost => bollemedost.navn)
        const bmoScore = top5bydel.map(bollemedost => Number(bollemedost.BMO_Score))


        if (myBydelChart) {
            myBydelChart.destroy();
        }

        myBydelChart = new Chart(bydelChart, {
            type: 'bar',
            data: {
                labels: bydelNavn,
                datasets: [{
                    label: "Bedste BMO",
                    data: bmoScore,
                    backgroundColor: '#685b4e',
                    hoverBackgroundColor: '#ff632d'
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 6,
                        ticks: {
                            stepSize: 0.5
                        }
                    }
                }
            }
        });
    })}


button.addEventListener('click', displayGraph)
