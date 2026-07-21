/* ===========================================================
   HAPPY BIRTHDAY JISHNU ❤️
   script.js
   Module 1 - Password Screen
===========================================================*/

// ---------------------------
// Password
// ---------------------------

const PASSWORD = "2709";

// Funny Romantic Messages
const wrongMessages = [
    "Oops! Even your birthday isn't the password ❤️😂",
    "Try again, detective! 🕵️‍♂️💕",
    "Nope! Ask Paru nicely 😜",
    "Wrong password... but you're still cute ❤️",
    "Hint: It's a very special date 😉",
    "Almost... not really 😂❤️"
];

// ---------------------------
// Elements
// ---------------------------

const passwordScreen = document.getElementById("password-screen");
const introScreen = document.getElementById("intro");

const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");

const message = document.getElementById("passwordMessage");

// ---------------------------
// Unlock Function
// ---------------------------

function unlockWebsite() {

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === PASSWORD) {

        message.style.color = "#28a745";
        message.textContent = "Unlocked ❤️";

        setTimeout(() => {

        passwordScreen.classList.add("hidden");
        website.classList.remove("hidden");

        bgMusic.volume = 0.4;   // 40% volume
        bgMusic.play().catch(error => {
         console.log("Music couldn't start:", error);
        });

        window.scrollTo({
        top: 0,
        behavior: "smooth"
        });

        startTypewriter();


        }, 700);

    }

    else {

        passwordInput.classList.add("shake");

        const randomMessage =
            wrongMessages[Math.floor(Math.random() * wrongMessages.length)];

        message.style.color = "#ff3d71";
        message.textContent = randomMessage;

        passwordInput.value = "";

        setTimeout(() => {

            passwordInput.classList.remove("shake");

        }, 450);

    }

}

// ---------------------------
// Events
// ---------------------------

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        unlockWebsite();

    }

});
/* ===========================================================
   Module 2 - Gift Opening & Birthday Intro
===========================================================*/

// ---------------------------
// Elements
// ---------------------------

const giftBox = document.getElementById("giftBox");
const cakeContainer = document.querySelector(".cake-container");
const cake = document.getElementById("cake");
const website = document.getElementById("website");
const bgMusic = document.getElementById("bgMusic");

// ---------------------------
// Cake Animation
// ---------------------------

cake.addEventListener("click", () => {

    cake.textContent = "🕯️🎂";

    createConfetti();

    setTimeout(() => {

        introScreen.classList.add("hidden");

        website.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 2500);

});

// ---------------------------
// Simple Confetti
// ---------------------------

function createConfetti() {

    const colors = [
        "#ff4d88",
        "#ffb3d9",
        "#ffd700",
        "#87cefa",
        "#90ee90",
        "#ffffff"
    ];

    for (let i = 0; i < 180; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.borderRadius = "50%";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";

        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const x = (Math.random() - 0.5) * 500;
        const y = window.innerHeight + 200;

        confetti.animate(
            [
                {
                    transform: "translate(0,0)",
                    opacity: 1
                },
                {
                    transform: `translate(${x}px,${y}px) rotate(${Math.random()*720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 2500 + Math.random() * 1200,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            confetti.remove();

        }, 3800);

    }

}
/* ===========================================================
   Module 3 - Typewriter, Love Counter & Animations
===========================================================*/

// ---------------------------
// Love Letter
// ---------------------------

const letter = `Happy Birthday, My Dearest One ❤️

Today is your day, and I just want you to know how grateful I am to have you in my life. From the day we became "us" on 27 September 2023, 
you've filled my world with happiness, laughter, and countless beautiful memories.

Thank you for being my safe place, my biggest smile, and the person who makes ordinary days feel special.

Sometimes it's not the big things that make me fall in love with you over and over again—it's the little things.

The way you care for me through your actions.
The way you tease me just to make me smile.
The silly fun you make to stop my crying.
The way you always hold me close.
yeah sometimes I feel like I don't deserve you,but maybe that's our destiny, to heal each other and grow together. 
yeah sometimes our egos clash and we fight, but I know that we always find our way back to each other.

maybe we don't end up together, but I know that we will always be a part of each other's lives.Being each other's best friend is the most beautiful thing that can happen to us. I will always be there for you, no matter what.

Thank you for loving me exactly the way I am.

I hope this birthday brings you as much happiness as you've brought into my life.

No matter where life takes us...

you'll always always be my favorite person, my best friend of my life.

Happy Birthday once again, my love ❤️

Forever Yours,
Paru 😉💖`;

const typewriter = document.getElementById("typewriter");

let letterIndex = 0;
let typingStarted = false;

function startTypewriter() {

    if (typingStarted) return;

    typingStarted = true;

    function type() {

        if (letterIndex < letter.length) {

            typewriter.textContent += letter.charAt(letterIndex);

            letterIndex++;

            setTimeout(type, 35);

        }

    }

    type();

}

// ---------------------------
// Love Counter
// ---------------------------

const startDate = new Date("2023-09-27T00:00:00");

function updateLoveCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (diff / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateLoveCounter();

setInterval(updateLoveCounter,1000);

// ---------------------------
// Floating Hearts
// ---------------------------

const heartContainer = document.getElementById("hearts-container");

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
        (5+Math.random()*5)+"s";

    heart.style.fontSize=
        (18+Math.random()*18)+"px";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,700);

// ---------------------------
// Scroll Reveal
// ---------------------------

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            if(entry.target.id==="love-letter"){

                startTypewriter();

            }

        }

    });

},{
    threshold:.25
});

document.querySelectorAll(".memory").forEach(el=>{

    observer.observe(el);

});

document.querySelectorAll(".favorite-timeline div").forEach(el=>{

    observer.observe(el);

});

observer.observe(document.getElementById("love-letter"));