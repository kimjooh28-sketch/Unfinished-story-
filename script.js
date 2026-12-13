
const screens = document.querySelectorAll(".screen");
const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");
const clickSound = document.getElementById("clickSound");

/* BUTTON CLICK SOUND */

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        if (clickSound) {
            clickSound.currentTime = 0;
            clickSound.play().catch(() => {});
        }
    });
});

function nextScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const next = document.getElementById(screenId);
    if (next) {
        next.classList.add("active");
    }

    if (screenId === "final") {
        startTyping();
    }
}

function startStory() {
    nextScreen("memory");

    music.play().then(() => {
        musicButton.textContent = "🔊 Music ON";
    }).catch(() => {
        musicButton.textContent = "🔇 Music OFF";
    });
}

function answer(choice) {
    const response = document.getElementById("response");

    const reactions = {
        "Maybe sometimes 🤭":
            "Ahaaa! So DJ still has a tiny space in your memories? 😂❤️",

        "Not even a little 😂":
            "Okay AI, I'll pretend I believe you. 😂",

        "Let us not talk about it ❤️":
            "Some answers speak louder than words. 👀❤️"
    };

    response.textContent = reactions[choice] || choice;

    setTimeout(() => {
        nextScreen("ending");
    }, 3000);
}

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            musicButton.textContent = "🔊 Music ON";
        }).catch(() => {
            musicButton.textContent = "🔇 Music OFF";
        });
    } else {
        music.pause();
        musicButton.textContent = "🔇 Music OFF";
    }
}

/* FINAL TYPING EFFECT */


function startTyping() {
    const finalScreen = document.getElementById("final");
    const replayButton = document.getElementById("replayButton");

    if (!finalScreen || finalScreen.dataset.typed === "true") {
        return;
    }

    const paragraphs = finalScreen.querySelectorAll("p");
    let completed = 0;

    if (replayButton) {
        replayButton.style.display = "none";
    }

    paragraphs.forEach(paragraph => {
        const originalText = paragraph.textContent;
        paragraph.textContent = "";

        let index = 0;

        function typeLetter() {
            if (index < originalText.length) {
                paragraph.textContent += originalText.charAt(index);
                index++;
                setTimeout(typeLetter, 45);
            } else {
                completed++;

                if (completed === paragraphs.length && replayButton) {
                    replayButton.style.display = "inline-block";
                }
            }
        }

        typeLetter();
    });

    finalScreen.dataset.typed = "true";
}

function restartStory() {
    const finalScreen = document.getElementById("final");
    const replayButton = document.getElementById("replayButton");

    finalScreen.dataset.typed = "false";
    replayButton.style.display = "none";

    const response = document.getElementById("response");
    if (response) {
        response.textContent = "";
    }

    nextScreen("intro");
}


/* GOLDEN PARTICLE SYSTEM */

function createParticle() {
    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    const size = Math.random() * 3 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 10000);
}

setInterval(createParticle, 700);

/* FLOATING HEARTS SYSTEM */

function createFloatingHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 12 + 12) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 6) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createFloatingHeart, 1800);
