let round;
let round_finish;
let total_round;
let player_win = 0;
let computer_win = 0;
let round_Counter = 1;
let Draw_round = 0;
let computer_option;

const homecard = document.getElementById("homepage");
const gamecard = document.getElementById("gamepage");
const resultcard = document.getElementById("resultpage");

const homebtn = document.getElementById("home");
const gamebtn = document.getElementById("game");
const resultbtn = document.getElementById("replay");

const rock = document.getElementById("Rock");
const paper = document.getElementById("Paper");
const scissors = document.getElementById("Scissors");

const result = document.getElementById("result");

const nextround = document.getElementById("nextround");

const choice = document.getElementById("choices");

const round_No = document.getElementById("roundno");

const total = document.getElementById("total");
const player = document.getElementById("player");
const computer = document.getElementById("computer");
const finalroundcon = document.getElementById("finalroundcon");
const drawround = document.getElementById("drawround");

let computeroption = () => {
  let option = Math.floor(Math.random() * 3 + 1);
  if (option == 1) {
    return "Rock";
  } else if (option == 2) {
    return "Paper";
  }
  return "Scissors";
};

let compare_option = (user_choice) => {
  if (user_choice === "Rock" && computer_option === "Paper") {
    return "Loss";
  } else if (user_choice === "Rock" && computer_option === "Scissors") {
    return "Win";
  } else if (user_choice === "Paper" && computer_option === "Scissors") {
    return "Loss";
  } else if (user_choice === "Paper" && computer_option === "Rock") {
    return "Win";
  } else if (user_choice === "Scissors" && computer_option === "Rock") {
    return "Loss";
  } else if (user_choice === "Scissors" && computer_option === "Paper") {
    return "Win";
  }
  return "Draw";
};

let result_compare = (round_result) => {
  total_round += 1;
  if (round_result == "Loss") {
    computer_win += 1;
    return `Computer Win!...🖥️`;
  } else if (round_result == "Win") {
    player_win += 1;
    return `You Win!...🙋‍♂️`;
  }
  Draw_round += 1;
  return `Draw Round!...⚖️`;
};

homebtn.addEventListener("click", () => {
  homecard.classList.add("hide");
  gamecard.classList.remove("hide");
  computer_option = computeroption();
  round = true;
  round_finish = false;
  total_round = 0;
});

gamebtn.addEventListener("click", () => {
  gamecard.classList.add("hide");
  resultcard.classList.remove("hide");
  if (total_round == 0) {
    finalroundcon.textContent = `Please Play Some Rounds`;
  } else {
    if (player_win > computer_win) {
      finalroundcon.textContent = `You won the match 🎉🥳🎊`;
      total.textContent = `Total Round: ${total_round}`;
      player.textContent = `You Win: ${player_win} match.`;
      computer.textContent = `Computer Win: ${computer_win} match.`;
      drawround.textContent = `Draw Round: ${Draw_round} Round.`;
    } else if (player_win < computer_win) {
      finalroundcon.textContent = `Computer won the match 🤖🏆`;
      total.textContent = `Total Round: ${total_round}`;
      player.textContent = `You Win: ${player_win} match.`;
      computer.textContent = `Computer Win: ${computer_win} match.`;
      drawround.textContent = `Draw Round: ${Draw_round} Round.`;
    } else {
      finalroundcon.textContent = `Draw match...`;
      total.textContent = `Total Round: ${total_round}`;
      player.textContent = `You Win: ${player_win} match.`;
      computer.textContent = `Computer Win: ${computer_win} match.`;
      drawround.textContent = `Draw Round: ${Draw_round} Round.`;
    }
  }
});

resultbtn.addEventListener("click", () => {
  resultcard.classList.add("hide");
  homecard.classList.remove("hide");
  round_Counter = 1;
  player_win = 0;
  computer_win = 0;
  round_Counter = 1;
  Draw_round = 0;
  choice.textContent = ``;
  result.textContent = ``;
  round_No.textContent = `Round :${round_Counter}`;
});

rock.addEventListener("click", () => {
  if (round) {
    result.textContent = `${result_compare(compare_option("Rock"))}`;
    round = false;
    round_finish = true;
    choice.textContent = `Your Choice:Rock \nComputer Choice:${computer_option}`;
  }
});

paper.addEventListener("click", () => {
  if (round) {
    result.textContent = `${result_compare(compare_option("Paper"))}`;
    round = false;
    round_finish = true;
    choice.textContent = `Your Choice:Paper \nComputer Choice:${computer_option}`;
  }
});

scissors.addEventListener("click", () => {
  if (round) {
    result.textContent = `${result_compare(compare_option("Scissors"))}`;
    round = false;
    round_finish = true;
    choice.textContent = `Your Choice:Scissors \nComputer Choice:${computer_option}`;
  }
});

nextround.addEventListener("click", () => {
  if (round_finish) {
    result.textContent = ``;
    round = true;
    round_Counter = round_Counter + 1;
    round_No.textContent = `Round :${round_Counter}`;
    computer_option = computeroption();
    choice.textContent = ``;
  } else {
    result.textContent = `Please select one of them!..`;
  }
});
