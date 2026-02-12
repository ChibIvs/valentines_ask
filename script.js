// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const sadText = document.getElementById("sad-text");

// Sad text options
const sadMessages = [
    "Please... 💔",
    "Why not? 😢",
    "You're breaking my heart...",
    "Think about it... 🥺",
    "Pretty please with hearts on top? ♡",
    "I really like you though... 😭",
    "Don't leave me hanging... 💔",
    "Give me a chance! 🥺",
    "Say yes! 🥺",
    "My heart can't take this... 💔",
    "I'm waiting for you... ♡",
    "Just one chance... 😭",
    "You'd make me so happy! ♡",
    "This is cruel... 😩",
    "How could you? 💔",
    "I love you... please? 👉👈",
    "Don't do this to me... 🥺",
    "My heart will break... 💔",
    "Reconsider please! 🙏",
    "I'm begging you... 😢"
];

let lastMessage = null;
let sadTextTimeout;

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Logic to move the NO btn and show sad text

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;

    // Clear any existing timeout
    clearTimeout(sadTextTimeout);

    // Get a random message that's different from the last one
    let randomMessage;
    do {
        randomMessage = sadMessages[Math.floor(Math.random() * sadMessages.length)];
    } while (randomMessage === lastMessage && sadMessages.length > 1);
    
    lastMessage = randomMessage;
    sadText.textContent = randomMessage;
    
    // Get letter-window for positioning context
    const letterWindow = document.querySelector(".letter-window");
    
    // Random position within window bounds (with padding from edges)
    const randomX = Math.random() * (letterWindow.offsetWidth - 180);
    const randomY = Math.random() * (letterWindow.offsetHeight - 100);
    
    sadText.style.position = "absolute";
    sadText.style.left = randomX + "px";
    sadText.style.top = randomY + "px";
    sadText.style.transform = "none";
    sadText.style.display = "block";
});

// Hide sad text after 3 seconds when mouse leaves the no button
noBtn.addEventListener("mouseleave", () => {
    sadTextTimeout = setTimeout(() => {
        sadText.style.display = "none";
    }, 3000);
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee! I love you so much♡!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
    
    // Hide sad text when yes is clicked
    clearTimeout(sadTextTimeout);
    sadText.style.display = "none";
});