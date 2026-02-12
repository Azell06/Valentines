const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("valentine-card");

let yesScale = 1;

// Array of sad messages for NO clicks
const sadMessages = [
    "lah",
    "isa pa",
    "misclick lng noh",
    "weh",
    "mali ata pindot mo",
    "no",
    "why so cruel?",
];

noBtn.addEventListener("click", () => {

    // Make YES button bigger every time
    yesScale += 0.25;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Move the NO button randomly
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    // Pick a random sad message
    const randomIndex = Math.floor(Math.random() * sadMessages.length);
    card.querySelector("p").textContent = sadMessages[randomIndex];

    // Make background slightly sadder
    document.body.style.background =
        "linear-gradient(135deg, #a18cd1, #fbc2eb)";
});

yesBtn.addEventListener("click", () => {
    card.innerHTML = `
        <h1>YAY!!!</h1>
        <h2>See you on our date</h2>
        <p>(Sabi na gusto mo ko eh)</p>
    `;

    document.body.style.background =
        "linear-gradient(135deg, #ff758c, #ff7eb3)";
});
