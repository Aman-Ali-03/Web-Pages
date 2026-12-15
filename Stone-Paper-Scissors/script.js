const homecard = document.getElementById("homepage");
const gamecard = document.getElementById("gamepage");
const resultcard = document.getElementById("resultpage");

const homebtn = document.getElementById("home");
const gamebtn = document.getElementById("game");
const resultbtn = document.getElementById("result");

homebtn.addEventListener("click",()=>{
    homecard.classList.add("hide");
    gamecard.classList.remove("hide");
})

gamebtn.addEventListener("click",()=>{
    gamecard.classList.add("hide");
    resultcard.classList.remove("hide");
})

resultbtn.addEventListener("click",()=>{
    resultcard.classList.add("hide");
    homecard.classList.remove("hide");
})