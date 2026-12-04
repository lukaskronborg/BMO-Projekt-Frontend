 // Query selects HTML //
    const spinBtn = document.querySelector("#spinBtn");
    const findBagerierBtn = document.querySelector("#findBagerierBtn");

    const wheelCanvas = document.querySelector("#spinWheel");

    const cityInput = document.querySelector("#byInput");

    const spinText = document.querySelector("#resultatText");


    // spinTheWheel funktion //
    findBagerierBtn.addEventListener("click", () => {

        const by = cityInput.value
        if (by === "") {
            console.log("Vælg venligst en by");
            return;
        }

        fetch(`http://localhost:3000/spinTheWheel?by=${encodeURIComponent(by)}`)
            .then(response => response.json())
            .then(bagerier => {

        console.log(bagerier)

                const bageriNavne = bagerier.map(bageri => {
                    return bageri.Navn;
                })

                const bageriData = bagerier.map(() => {
                    return 1;
                })

                const wheelColors = [
                    ""
                ]
    })
})

