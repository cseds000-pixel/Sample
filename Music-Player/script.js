const musicList = [
    {
        "letter": "Z",
        "image": "https://5.imimg.com/data5/XY/DI/MY-3054459/single-drum.jpg",
        "audio": "./sounds/kick.wav"
    },
    {
        "letter": "A",
        "image": "https://media.istockphoto.com/id/1172928362/photo/red-drum-with-stick.jpg?s=612x612&w=0&k=20&c=iZvr-UuP_f_8QekpjOMr1VU_Ez3mrdN0o4wFwelOaxI=",
        "audio": "./sounds/snare.wav"
    },
    {
        "letter": "H",
        "image": "https://media.istockphoto.com/id/1363148647/photo/black-snare-drum-and-drumsticks-isolated-on-white-background-3d-rendered.jpg?s=612x612&w=0&k=20&c=jI7JLhZyXV6-teV7VJfMsHc3oM3Gtu_oq1nnk8v8OYQ=",
        "audio": "./sounds/clap.wav"
    },
    {
        "letter": "E",
        "image": "https://img.freepik.com/premium-photo/single-snare-drum-isolated-white-background_941600-88460.jpg",
        "audio": "./sounds/tom.wav"
    },
    {
        "letter": "E",
        "image": "https://5.imimg.com/data5/XY/DI/MY-3054459/single-drum.jpg",
        "audio": "./sounds/ride.wav"
    },
    {
        "letter": "R",
        "image": "https://media.istockphoto.com/id/186875718/photo/silver-chrome-snare-drum-with-sticks-instrument-on-white-background.jpg?s=612x612&w=0&k=20&c=K9hq3AfrfM2yk7LNpxVjw7zBE5c4wUnnm8GbKIxe3ek=",
        "audio": "./sounds/openhat.wav"
    }
]

const musicCont = document.getElementById("music-cont")


musicList.forEach(item => {
    const contEl = document.createElement("div")
    const headEl = document.createElement("h1")

    headEl.textContent = item.letter

    item.elementReference = contEl

    Object.assign(headEl.style, {
        color: "#F00051",
        fontSize: "150px",
        textShadow: "3px 0 white",
        pointerEvents: "none"
    })

    Object.assign(contEl.style, {
        height: "200px",
        width: "200px",
        borderRadius: "15px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("${item.image}") center / cover no-repeat`,
        margin: "10px",
        padding: "15px",
        transition: "transform 0.1s ease",
        border: "10px solid #404B69"
    })

    item.triggerHit = () => {
        const audio = new Audio(item.audio)
        audio.currentTime = 0;
        audio.play()

        contEl.style.transform = "scale(0.95)";
        setTimeout(() => {
            contEl.style.transform = "scale(1)";
        }, 100);
    }

    contEl.addEventListener("click", item.triggerHit)

    contEl.appendChild(headEl)
    musicCont.appendChild(contEl)
})


window.addEventListener("keydown", (e) => {
    if(!e.key) return;

    const key = e.key.toUpperCase()

    const matchedItem = musicList.find(item => item.letter == key)

    if(matchedItem) matchedItem.triggerHit()
})
