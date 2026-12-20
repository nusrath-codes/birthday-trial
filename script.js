
const messages = [
    "You make ordinary moments special! 💗",
    "May your dreams turn into beautiful memories! ✨",
    "You deserve endless happiness and smiles! 🌸",
    "Keep shining and spreading happiness! 💜"
];

let poppedCount = 0;
let envelopeOpened = false;

// Switch between screens
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// 1. Unlock
function unlock() {
    showScreen("envelopeScreen");

    const music = document.getElementById("music");
    music.volume = 0.4;
    music.play().catch(() => {
        console.log("Music will play when playback is allowed.");
    });
}

// 2. Open envelope
function openEnvelope() {
    if (envelopeOpened) return;

    envelopeOpened = true;

    document.querySelector(".envelope").classList.add("open");

    document.getElementById("birthdayText").classList.add("visible");

    setTimeout(() => {
        document.getElementById("balloonNext")
            .classList.remove("hidden");
    }, 1200);
}

// 3. Show balloons
function showBalloons() {
    showScreen("balloonScreen");
}

// 4. Pop balloons
function popBalloon(balloon, index) {
    if (balloon.classList.contains("popped")) return;

    balloon.classList.add("popped");
    balloon.disabled = true;

    const messageBox = document.getElementById("balloonMessage");

    messageBox.innerHTML = messages[index];

    poppedCount++;

    if (poppedCount === messages.length) {
        setTimeout(() => {
            messageBox.classList.add("hidden");

            const finalBox =
                document.getElementById("finalMessage");

            finalBox.innerHTML =
                "<h2>All For You! 💗</h2>" +
                "<p>" + messages.join("<br><br>") + "</p>" +
                "<h2>HAPPY BIRTHDAY! 🎂</h2>";

            finalBox.classList.remove("hidden");

            document.getElementById("surpriseNext")
                .classList.remove("hidden");
        }, 600);
    }
}

// 5. Surprise options
function showChoices() {
    showScreen("choiceScreen");
}

// 6. Letter
function showLetter() {
    showScreen("letterScreen");
}

// 7. Gift
function openGift() {
    showScreen("giftScreen");
}

function revealGift() {
    document.getElementById("giftReveal").innerHTML =
        "Surprise! 🎉<br>" +
        "Wishing you a day full of joy, laughter and happiness! 💗";
}

// 8. Photo gallery
function showGallery() {
    showScreen("galleryScreen");
}

// 9. Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["♥", "♡", "💗", "💕"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6500);
}

setInterval(createHeart, 600);
const scrollObserver = new MutationObserver(() => {
    const headings = document.querySelectorAll("h1, h2, h3");

    headings.forEach(heading => {
        if (heading.textContent.includes("All For You") &&
            heading.getBoundingClientRect().height > 0) {

            scrollObserver.disconnect();

            const start = window.scrollY;
            const target = heading.getBoundingClientRect().top
                + window.scrollY
                - (window.innerHeight *0.2);

            const duration = 2500;
            const startTime = performance.now();

            function animateScroll(time) {
                const progress = Math.min(
                    (time - startTime) / duration, 1
                );

                const ease = 1 - Math.pow(1 - progress, 3);

                window.scrollTo(
                    0,
                    start + (target - start) * ease
                );

                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            }

            requestAnimationFrame(animateScroll);
        }
    });
});

scrollObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true
});