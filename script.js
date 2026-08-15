// ===============================
// SPIN & DARE GAME
// ===============================


// 20 DARES

const dares = [
"Give a sweet kiss 😘",
"Give a warm hug 🤗", 
"show your 00 📸", 
"Tell me naughty dream with me😏", 
" show me your underware 💕",
" use on slang 👀",
 "Give your best romantic smile 😊", 
 "Say one thing you love about me ❤️", 
 "Make a funny face for 10 seconds 😂",
  "Send me your cutest selfie 🤳", 
  "Whisper something sweet 💗", 
  " Sing a love song for me 🎶",
   " try to make me laugh 🤝",
    "Give a forehead kiss 💋",
     "Tell me your first impression of me 😌",
      " give me dare 🤫",
       "Say my name in the cutest voice 🥰",
        "show me one segs pose✨",
         " show me your pee 🤫", 
         "Give me a compliment without thinking 💕",
         " next time suck 10 minit 💕",
         "don't touch 5 minit in romance time💕",
         "slap in segs time 💕",
         " start 8 minit mine 💕",
         " ass grabbing💕",
         " slap my ass 💕",
         "rough 8 minit minimum  💕",
         "Slow 10 minit💕", 
         "next segs time were partner demand dress💕",
         "tie my hand 💕",
         "blined fold 5 minit 💕",
         "bath with me 💕",


];


// ===============================
// GAME VARIABLES
// ===============================

let player1 = "";

let player2 = "";

let currentPlayer = 1;

let rotation = 0;

let spinning = false;

let animationId;

let lastTime = 0;

let spinSpeed = 18;


// ===============================
// PAGES
// ===============================

const page1 =
    document.getElementById("page1");

const page2 =
    document.getElementById("page2");

const page3 =
    document.getElementById("page3");


// ===============================
// HTML ELEMENTS
// ===============================

const wheel =
    document.getElementById("wheel");

const spinBtn =
    document.getElementById("spinBtn");

const stopBtn =
    document.getElementById("stopBtn");

const dareText =
    document.getElementById("dareText");

const winnerText =
    document.getElementById("winnerText");

const turnText =
    document.getElementById("turnText");


// ===============================
// PAGE SWITCH
// ===============================

function showPage(page) {

    page1.classList.remove("active");

    page2.classList.remove("active");

    page3.classList.remove("active");

    page.classList.add("active");
}


// ===============================
// START GAME
// ===============================

function startGame() {

    player1 =
        document
        .getElementById("player1")
        .value
        .trim();

    player2 =
        document
        .getElementById("player2")
        .value
        .trim();


    if (
        player1 === "" ||
        player2 === ""
    ) {

        alert(
            "Please enter both player names ❤️"
        );

        return;
    }


    // Start from Player 1

    currentPlayer = 1;


    // Update player name

    updateTurn();


    // PAGE 1 → PAGE 2

    showPage(page2);
}


// ===============================
// UPDATE TURN
// ===============================

function updateTurn() {

    let name =
        currentPlayer === 1
            ? player1
            : player2;


    turnText.innerText =
        "🎯 " + name + "'s Turn";
}


// ===============================
// SPIN
// ===============================

function spinWheel() {

    if (spinning) return;


    spinning = true;


    spinBtn.disabled = true;

    stopBtn.disabled = false;


    spinSpeed = 35;


    lastTime =
        performance.now();


    wheel.classList.add(
        "spinning"
    );


    animationId =
        requestAnimationFrame(
            animateSpin
        );
}


// ===============================
// ANIMATION
// ===============================

function animateSpin(time) {

    if (!spinning) return;


    let delta =
        (time - lastTime) / 16.67;


    lastTime = time;


    rotation +=
        spinSpeed * delta;


    wheel.style.transform =
        `rotate(${rotation}deg)`;


    animationId =
        requestAnimationFrame(
            animateSpin
        );
}


// ===============================
// STOP
// ===============================

function stopWheel() {

    if (!spinning) return;


    spinning = false;


    cancelAnimationFrame(
        animationId
    );


    wheel.classList.remove(
        "spinning"
    );


    stopBtn.disabled = true;


    // ===============================
    // RANDOM DARE
    // ===============================

    const randomIndex =
        Math.floor(
            Math.random() *
            dares.length
        );


    const selectedDare =
        dares[randomIndex];


    // ===============================
    // CURRENT PLAYER
    // ===============================

    const currentName =
        currentPlayer === 1
            ? player1
            : player2;


    // ===============================
    // RESULT
    // ===============================

    winnerText.innerText =
        currentName +
        "'s Dare 😈";


    dareText.innerText =
        selectedDare;


    // ===============================
    // PAGE 2 → PAGE 3
    // ===============================

    setTimeout(() => {

        showPage(page3);

    }, 300);
}


// ===============================
// DONE → NEXT PLAYER
// ===============================

function nextTurn() {


    // ===============================
    // CHANGE PLAYER
    // ===============================

    if (currentPlayer === 1) {

        currentPlayer = 2;

    } else {

        currentPlayer = 1;
    }


    // ===============================
    // UPDATE TURN
    // ===============================

    updateTurn();


    // ===============================
    // RESET BUTTONS
    // ===============================

    spinBtn.disabled = false;

    stopBtn.disabled = true;

    spinning = false;


    // ===============================
    // PAGE 3 → PAGE 2
    // ===============================

    showPage(page2);
}