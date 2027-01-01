
const ferret = document.getElementById("ferret");
const reaction = document.getElementById("reaction");
const greeting = document.getElementById("greeting");
const daysAway = document.getElementById("days-away");

// ANIMATIONS

const animations = {
    idle: "gifs/Ferret_sit.gif",
    feed: "gifs/ferret_drinking.gif",
    pet: "gifs/Ferret_cuddle.gif",
    brush: "gifs/ferret_brushing.gif",
    forgive: "gifs/Ferret_forgiving.gif"
};

// MEMORY VARIABLES

let animationTimer;
let isAngry = false;
let petsNeeded = 0;
let petsGiven = 0;

let welcomeMessage = "I'm happy you're here! ♡";
let welcomeAnimation = animations.idle;


// ABSENCE SYSTEM

const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit) {

    const difference = Date.now() - Number(lastVisit);
    const days = Math.floor(difference / 86400000);

    daysAway.textContent = `Days away: ${days}`;

    if (days === 0) {

        greeting.textContent = "Welcome back! ♡";
        welcomeMessage = "I missed you!";
        welcomeAnimation = "gifs/happy_greeting.gif";

    } else if (days <= 2) {

        greeting.textContent = "Oh! You're back!";
        welcomeMessage = "Hello again! ♡";
        welcomeAnimation = "gifs/happy_greeting.gif";

    } else if (days <= 6) {

        greeting.textContent = "Look who's back!";
        welcomeMessage = "I missed you!";
        welcomeAnimation = "gifs/Angry.gif";

    } else if (days <= 9) {

        greeting.textContent = "HMPH. You're back.";
        welcomeMessage = "I'm angry with you!";
        welcomeAnimation = "gifs/Angry_2.gif";
        isAngry = true;
        petsNeeded = 2;

    } else if (days <= 13) {

        greeting.textContent = "HOW COULD YOU?";
        welcomeMessage = "I'm VERY angry!";
        welcomeAnimation = "gifs/Angry_3.gif";
        isAngry = true;
        petsNeeded = 3;

    } else {

        greeting.textContent = "UNBELIEVABLE.";
        welcomeMessage = "I AM FURIOUS.";
        welcomeAnimation = "gifs/Angry_3.gif";
        isAngry = true;
        petsNeeded = 3;
    }

} else {

    greeting.textContent = "Hello, new friend!";
    welcomeMessage = "Let's be friends!";
}

// Save current visit
localStorage.setItem("lastVisit", Date.now());

// Display welcome reaction

ferret.src = welcomeAnimation;
reaction.textContent = welcomeMessage;


// INTERACTION FUNCTION

function interact(animation, message, duration = 4000) {

    clearTimeout(animationTimer);

    ferret.src = animation;
    reaction.textContent = message;

    animationTimer = setTimeout(() => {

        ferret.src = animations.idle;

        if (isAngry) {
            ferret.src = welcomeAnimation;
            reaction.textContent = "I'm still upset with you!";
        } else {
            reaction.textContent = welcomeMessage;
        }

    }, duration);
}


// FEED

document.getElementById("feed").onclick = () => {

    if (isAngry) {
        reaction.textContent = "I DON'T WANT YOUR MILK.";
        return;
    }

    interact(animations.feed, "Mmmm! Strawberry milk! ♡");
};


// PET

document.getElementById("pet").onclick = () => {

    if (isAngry) {

        clearTimeout(animationTimer);
        petsGiven++;

        if (petsGiven < petsNeeded) {

            ferret.src = welcomeAnimation;
            reaction.textContent =
                `HMPH. ${petsGiven}/${petsNeeded} pets. I'm STILL angry!`;

        } else {

            ferret.src = animations.forgive;
            reaction.textContent = "Okay... I forgive you. ♡";

            animationTimer = setTimeout(() => {

                isAngry = false;
                petsGiven = 0;
                petsNeeded = 0;

                ferret.src = animations.idle;
                welcomeAnimation = animations.idle;
                welcomeMessage = "Prrrr... I missed you!";
                reaction.textContent = welcomeMessage;
                greeting.textContent = "Friends again! ♡";

            }, 4000);
        }

        return;
    }

    interact(animations.pet, "Prrrrrrrr... ♡");
};


// BRUSH

document.getElementById("brush").onclick = () => {

    if (isAngry) {
        reaction.textContent = "DON'T TOUCH ME.";
        return;
    }

    interact(animations.brush, "I feel so fluffy!");
};
