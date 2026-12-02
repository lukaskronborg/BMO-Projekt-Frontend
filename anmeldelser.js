async function getInstagramPost() {

    const postUrl = "https://www.instagram.com/p/ClofDwOMvim/";

    const response = await fetch(
        `http://localhost:3000/instagramPost?url=${encodeURIComponent(postUrl)}`
    );

    const data = await response.json();

    document.querySelector("#instagramPost").innerHTML = data.html;

    window.instgrm.Embeds.process();
}

getInstagramPost();