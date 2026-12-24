
// Birthday date: 28 December 2026
const birthday = new Date(2026, 11, 28, 0, 0, 0);

function updateCountdown() {

    const now = new Date();
    const difference = birthday - now;

    if (difference <= 0) {
        document.querySelector("h1").innerHTML =
            "Happy Birthday! 🎂❤️";

        document.querySelector(".count-heading").innerHTML =
            "Today Is Your Special Day! 🌷";

        document.querySelector(".countdown").innerHTML =
            "<h2>🎉 HAPPY BIRTHDAY 🎉</h2>";

        document.querySelector(".date").innerHTML =
            "Your beautiful day has arrived! ❤️";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Create animated tulip tree

const tree = document.getElementById("flowerTree");

for (let i = 0; i < 55; i++) {

    const flower = document.createElement("span");

    flower.className = "flower";
    flower.innerHTML = "🌷";

    // Heart-shaped flower arrangement
    const t = (i / 55) * Math.PI * 2;

    const x = 130 + 105 * Math.pow(Math.sin(t), 3);

    const y = 100 - (
        80 * Math.cos(t) -
        30 * Math.cos(2 * t) -
        12 * Math.cos(3 * t) -
        5 * Math.cos(4 * t)
    ) / 1.5;

    flower.style.left = x + "px";
    flower.style.top = y + "px";

    flower.style.animationDelay =
        Math.random() * 3 + "s";

    flower.style.fontSize =
        (16 + Math.random() * 13) + "px";

    tree.appendChild(flower);
}


// Falling flower petals

const petals = document.getElementById("petals");

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    const flowers = ["🌸", "🌷", "💗", "🌺"];

    petal.innerHTML =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 18) + "px";

    const duration = 5 + Math.random() * 6;

    petal.style.animationDuration = duration + "s";

    petals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

setInterval(createPetal, 400);


// Surprise button

const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function() {

    const surprise = document.getElementById("surprise");

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {
        surpriseBtn.innerHTML = "Close Surprise 💗";
    } else {
        surpriseBtn.innerHTML = "Open Your Little Surprise 💌";
    }

});

