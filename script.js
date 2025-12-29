// Fade-in on scroll
const blocks = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    blocks.forEach(block => {
        const rect = block.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            block.classList.add("show");
        }
    });
});

// Falling Hearts Animation
const heartContainer = document.getElementById("falling-hearts");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 5) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);

// Glitter Cursor Effect
document.addEventListener("mousemove", function(e) {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";
    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
});

// Typing Animation for Heading
const text = "Happy Birthday, My Love ❤️";
let index = 0;

function typeEffect() {
    const heading = document.getElementById("typed-text");
    if (index < text.length) {
        heading.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 120); 
    }
}

window.onload = typeEffect;

// Parallax Background Scroll Effect
window.addEventListener("scroll", () => {
    let scrolled = window.pageYOffset;
    document.querySelector(".hero").style.backgroundPositionY = -(scrolled * 0.1) + "px";
});

// Click Hearts Effect
document.addEventListener("click", function(e) {
    const heart = document.createElement("div");
    heart.classList.add("click-heart");
    heart.innerHTML = "💖";
    
    heart.style.left = e.pageX + "px";
    heart.style.top = e.pageY + "px";
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
});

// Floating Background Words
const words = ["love", "forever", "you & me", "my heart", "always", "us", "yours", "mine"];
const floatingContainer = document.getElementById("floating-words");

function createWord() {
    const span = document.createElement("span");
    span.classList.add("word");
    span.innerHTML = words[Math.floor(Math.random() * words.length)];

    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (8 + Math.random() * 5) + "s";

    floatingContainer.appendChild(span);

    setTimeout(() => {
        span.remove();
    }, 12000);
}

setInterval(createWord, 1500);

// Background Music Play/Pause
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicBtn.addEventListener("click", () => {
    if (!isPlaying) {
        bgMusic.play();
        musicBtn.innerHTML = "⏸️ Pause Music";
        isPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = "🎧 Play Our Song";
        isPlaying = false;
    }
});

function createConfetti() {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    // random position & color
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = (1 + Math.random() * 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 2500);
}

function randomColor() {
    const colors = ["#ff7eb9", "#ff65a3", "#7afcff", "#feff9c", "#fff740"];
    return colors[Math.floor(Math.random() * colors.length)];
}

// MAGIC GIFT BOX FUNCTION
function openGiftBox() {
    const box = document.querySelector(".gift-box");
    const popup = document.getElementById("gift-popup");

    // Animation: box pops open
    box.style.transform = "scale(0)";
    box.style.opacity = "0";

    // Show popup
    popup.style.display = "block";

    // Sparkles burst
    for (let i = 0; i < 30; i++) {
        createSparkle();
    }
}

// Sparkle burst effect
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle-effect");

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
}

// PREMIUM LETTER OPEN FUNCTION
function openPremiumLetter() {
    const letterBox = document.getElementById("premium-letter");
    const music = document.getElementById("letterMusic");

    // Show letter box
    letterBox.style.display = "block";

    // Play music softly
    music.volume = 0.4;
    music.play();

    // Sparkles
    for (let i = 0; i < 20; i++) {
        createSparkle();
    }

    // Start typewriter
    typeLetter();
}

// TYPEWRITER EFFECT
let letterText = 
"My love…\n\n" +
"I don’t know how you do it, but you make even the smallest moments feel warm, soft, and full of meaning.\n\n" +
"There is a part of me that feels calm with you, and another part that becomes excited—the one that smiles a little too much when I hear your name… the one that misses you even when we just talked.\n\n" +
"You make me feel seen… heard… chosen… and that is a rare kind of magic.\n\n" +
"I love the way you talk, the way you look at me, the way you make my heart beat faster as if it’s trying to say your name.\n\n" +
"There are days when I imagine you beside me—your hand holding mine, your voice a little softer, your presence pulling me closer without even trying.\n\n" +
"And if I’m honest… you don’t even know how much space you’ve taken inside my heart.\n\n" +
"Thank you… for existing the way you do. For being gentle without realizing it… for making me feel something I can’t put into simple words.\n\n" +
"If this letter reaches you today, just know one thing:\n\n" +
"My heart chooses you… over and over, in every version of this universe. ❤️";

let letterIndex = 0;

function typeLetter() {
    const output = document.getElementById("typed-letter");

    if (letterIndex < letterText.length) {
        output.innerHTML += letterText.charAt(letterIndex);
        letterIndex++;
        setTimeout(typeLetter, 70); // speed
    }
}
