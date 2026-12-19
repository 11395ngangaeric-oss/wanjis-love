
// =====================================
// WANJIS - MY FOREVER LOVE
// =====================================


// OPEN THE LOVE WEBSITE

function openMyHeart() {

    document.getElementById("welcome")
        .classList.add("hidden");

    document.getElementById("mainContent")
        .classList.remove("hidden");

    startLoveLetter();

}


// =====================================
// LOVE LETTER - WORD BY WORD
// =====================================

const loveWords = `My beautiful Wanjis,

I honestly do not know where to begin because there are so many beautiful things I want to tell you.

I want you to know that having you in my life is one of the greatest blessings I could ever ask for.

You have become more than just a girlfriend to me. You are my best friend, my happiness, my peace and the woman I see in my future.

Every time I think about tomorrow, I see you in it.

I imagine us building a beautiful home together, sharing laughter, overcoming challenges and celebrating our achievements.

I want to wake up beside you, hold your hand and remind you that you are loved.

I want to be there when you are happy, and especially when life becomes difficult.

I want to be your comfort, your biggest supporter and the person you can always count on.

My dream is not just to have you today. My dream is to marry you, build a family with you and watch you become the wonderful mother of our children.

I know that life will not always be perfect, but I promise to keep learning, growing and choosing you.

I cannot promise that every day will be easy, but I want to make sure that you never have to question how much you mean to me.

Thank you for being my Wanjis.

Thank you for giving me reasons to smile.

Thank you for being part of my beautiful story.

If I could choose a person to spend my lifetime with, I would choose you again and again.

I love you, my woman.

Today, tomorrow and for all the days that follow.

Forever yours. ❤️`;

let typingInterval;


// TYPE THE LETTER

function startLoveLetter() {

    const letter = document.getElementById("loveLetter");

    const signature = document.getElementById("signature");

    const words = loveWords.split(/\s+/);

    let index = 0;

    clearInterval(typingInterval);

    letter.textContent = "";

    signature.textContent = "";

    typingInterval = setInterval(function() {

        if (index < words.length) {

            letter.textContent += words[index] + " ";

            index++;

        } else {

            clearInterval(typingInterval);

            signature.textContent =
                "With all my love, Your Forever Person ❤️";

        }

    }, 130);

}


// RESTART THE LETTER

function restartLetter() {

    startLoveLetter();

}


// =====================================
// ANNIVERSARY COUNTDOWN
// =====================================

function updateCountdown() {

    const now = new Date();

    let year = now.getFullYear();

    let month = now.getMonth();

    let target;

    const anniversaryMessage =
        document.getElementById("anniversaryMessage");


    if (now.getDate() === 27) {

        anniversaryMessage.textContent =
            "HAPPY ANNIVERSARY, MY WANJIS! ❤️";

        target = new Date(year, month + 1, 27, 0, 0, 0);

    } else {

        if (now.getDate() > 27) {

            month++;

        }

        target = new Date(year, month, 27, 0, 0, 0);

        anniversaryMessage.textContent =
            "Counting down to our next beautiful day ❤️";

    }


    const difference = target - now;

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


    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// UPDATE EVERY SECOND

updateCountdown();

setInterval(updateCountdown, 1000);


// =====================================
// REASONS WHY I LOVE WANJIS
// =====================================

const reasons = [

    "I love the way you make my heart happy. ❤️",

    "I love your beautiful smile.",

    "I love having you in my life.",

    "I love the way you make ordinary days special.",

    "I love the person I am becoming with you.",

    "I love dreaming about our future together.",

    "I love your presence, even when we say nothing.",

    "I love that you are my Wanjis.",

    "I love the thought of growing old with you.",

    "I love you because you are you. ❤️"

];

let reasonIndex = 0;


function showReason() {

    document.getElementById("reason").textContent =
        reasons[reasonIndex];

    reasonIndex++;

    if (reasonIndex >= reasons.length) {

        reasonIndex = 0;

    }

}


// =====================================
// FINAL SURPRISE
// =====================================

function showSurprise() {

    document.getElementById("surpriseMessage")
        .classList.remove("hidden");

}


// =====================================
// MUSIC PLAYER
// =====================================

const malaika = document.getElementById("malaika");

const rehab = document.getElementById("rehab");


malaika.addEventListener("play", function() {

    rehab.pause();

});


rehab.addEventListener("play", function() {

    malaika.pause();

});


// =====================================
// FLOATING HEARTS
// =====================================

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(function() {

        heart.remove();

    }, 8000);

}


setInterval(createHeart, 800);

