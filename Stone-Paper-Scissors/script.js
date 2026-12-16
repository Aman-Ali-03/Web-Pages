let round;
let round_finish;

const homecard = document.getElementById("homepage");
const gamecard = document.getElementById("gamepage");
const resultcard = document.getElementById("resultpage");

const homebtn = document.getElementById("home");
const gamebtn = document.getElementById("game");
const resultbtn = document.getElementById("result");

let computeroption = () => {
  let option = Math.floor(Math.random() * 3 + 1);
  if (option == 1) {
    return "Rock";
  } else if (option == 2) {
    return "Paper";
  }
  return "Scissors";
};
let computer_option;

let compare_option = (user_choice) => {
  if (user_choice === "Rock" && computer_option === "Paper") {
    return "Loss";
  } else if (user_choice === "Rock" && computer_option === "Scissors") {
    return "Win";
  } else if (user_choice === "Paper" && computer_option === "Scissors") {
    return "Loss";
  } else if (user_choice === "Paper" && computer_option === "Rock") {
    return "win";
  } else if (user_choice === "Scissors" && computer_option === "Rock") {
    return "Loss";
  } else if (user_choice === "Scissors" && computer_option === "Paper") {
    return "Win";
  }
  return "Draw";
};

const rock = document.getElementById("Rock");
const paper = document.getElementById("Paper");
const scissors = document.getElementById("Scissors");

const result = document.getElementById("result");

const nextround = document.getElementById("nextround");

const round_No = document.getElementById("roundno");
let round_Counter = 1;

homebtn.addEventListener("click", () => {
  homecard.classList.add("hide");
  gamecard.classList.remove("hide");
  computer_option = computeroption();
  round = true;
  round_finish = false;
});

gamebtn.addEventListener("click", () => {
  gamecard.classList.add("hide");
  resultcard.classList.remove("hide");
});

resultbtn.addEventListener("click", () => {
  resultcard.classList.add("hide");
  homecard.classList.remove("hide");
});

rock.addEventListener("click", () => {
  if (round) {
    let userchoice = "Rock";
    result.textContent = `You ${compare_option(userchoice)} this round.`;
    round = false;
    round_finish = true;
  }
});

paper.addEventListener("click", () => {
  if (round) {
    let userchoice = "Paper";
    result.textContent = `You ${compare_option(userchoice)} this round.`;
    round = false;
    round_finish = true;
  }
});

scissors.addEventListener("click", () => {
  if (round) {
    let userchoice = "Scissors";
    result.textContent = `You ${compare_option(userchoice)} this round.`;
    round = false;
    round_finish = true;
  }
});

nextround.addEventListener("click", () => {
  if (round_finish) {
    result.textContent = ``;
    round = true;
    round_Counter = round_Counter + 1;
    round_No.textContent = `Round :${round_Counter}`;
    computer_option = computeroption();
  }
  else
  {
    result.textContent = `Please select one of them!..`;
  }
});
