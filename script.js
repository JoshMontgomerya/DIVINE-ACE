const BJCardBtn = document.querySelector("#BJ-cardbtn");
const RLCardBtn = document.querySelector("#RL-cardbtn");
const SLCardBtn = document.querySelector("#SL-cardbtn");

const BJBTN = document.querySelector("#BJ-btn");
const RLBTN = document.querySelector("#RL-btn");
const SLBTN = document.querySelector("#SL-btn");

const profileBTN = document.querySelector("#profile-btn");
const statsBTN = document.querySelector("#stats-btn");
const settingsBTN = document.querySelector("#settings-btn")


if (BJCardBtn) {
    BJCardBtn.addEventListener("click", function() {
        window.location.href = "BlackJack.html";
    });
}

if (RLCardBtn) {
    RLCardBtn.addEventListener("click", function() {
        window.location.href = "Roulette.html";
    });
}

if (SLCardBtn) {
    SLCardBtn.addEventListener("click", function() {
        window.location.href = "Slots.html";
    });
}

if (BJBTN) {
const BJtitle = document.querySelector("#BJ-title");

    BJBTN.addEventListener("click", function(){
        BJBTN.style.display = "none";
        BJtitle.style.display = "none";
        BlackJack.style.backgroundImage = "url(images/game-background.png)";
    });
} 

if (RLBTN) {
    const RLtitle = document.querySelector("#RL-title");

    RLBTN.addEventListener("click", function(){
            RLBTN.style.display = "none";
            RLtitle.style.display = "none";
            Roulette.style.backgroundImage = "url(images/game-background.png)";
    });
}

if (SLBTN) {
    const SLtitle = document.querySelector("#SL-title");

    SLBTN.addEventListener("click", function(){
        SLBTN.style.display = "none";
        SLtitle.style.display = "none";
        Slots.style.backgroundImage = "url(images/game-background.png)";
    });
}

if (profileBTN) {
    profileBTN.addEventListener("click", function(){
     window.location.href = "Profile.html";

    });
}
