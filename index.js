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

BJ.addEventListener("click", function() {
 window.location.href = "BlackJack.html";
});

RL.addEventListener("click", function() {
    window.location.href = "Roulette.html";
});

SL.addEventListener("click", function() {
    window.location.href = "Slots.html";
});

BJBTN.addEventListener("click", function(){
console.log("button was clicked");
}); 