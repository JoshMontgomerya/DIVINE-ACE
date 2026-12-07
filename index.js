const BJ = document.querySelector("#BJ");
const RL = document.querySelector("#RL");
const SL = document.querySelector("#SL");

const BJBTN = document.querySelector("#BJ-btn");
const RLBTN = document.querySelector("#RL-btn");
const SLBTN = document.querySelector("#SL-btn");

const BJtitle = document.querySelector("#BJ-title");
const RLtitle = document.querySelector("#RL-title");
const SLtitle = document.querySelector("#SL-title");

const BlackJack = document.querySelector(".blackjack");
const Roulette = document.querySelector(".roulette");
const Slots = document.querySelector(".slots");

const profileBTN = document.querySelector("#profile-btn")
const statsBTN = document.querySelector("#stats-btn")
const settingsBTN = document.querySelector("#settings-btn")

if (BJ) {
    BJ.addEventListener("click", function() {
        window.location.href = "BlackJack.html";
    });
}

if (RL) {
RL.addEventListener("click", function() {
    window.location.href = "Roulette.html";
});
}

if (SL) {
    SL.addEventListener("click", function() {
        window.location.href = "Slots.html";
    });
}

if (BJBTN) {
    BJBTN.addEventListener("click", function(){
        BJBTN.style.display = "none";
        BJtitle.style.display = "none";
        BlackJack.style.backgroundImage = "url(images/game-background.png)";
    });
} 

if (RLBTN) {
    RLBTN.addEventListener("click", function(){
            RLBTN.style.display = "none";
            RLtitle.style.display = "none";
            Roulette.style.backgroundImage = "url(images/game-background.png)";
    });
}

if (SLBTN) {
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
