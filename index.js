console.log("Script loaded...");

const container = document.querySelector("#container");
const newsDiv = document.querySelector("#news");

const btn1 = document.createElement("button");
btn1.textContent = "Rock";
const btn2 = document.createElement("button");
btn2.textContent = "Paper";
const btn3 = document.createElement("button");
btn3.textContent = "Scissors";

container.append(btn1, btn2, btn3);

container.addEventListener('click', (e) => {
  const btnPressed = e.target.textContent;
  humanChoice = btnPressed.toLowerCase();
  let computerChoice = getComputerChoice();
  playRound(computerChoice);
});

let humanChoice = "";

function getComputerChoice() {
  let choice = Math.random() * 10;

  if (choice < 4) {
    return "rock";
  } else if (choice > 7) {
    return "paper";
  } else {
    return "scissors";
  }
}

function playRound(computerChoice) {
  if (computerChoice === humanChoice) {
    newsDiv.textContent = "Draw! Play again.";
    return;
  }

  if (computerChoice === "rock") {
    if (humanChoice === "paper") {
      newsDiv.textContent = "Paper beats Rock! Human wins this round.";
      return;
    } else if (humanChoice === "scissors") {
      newsDiv.textContent = "Rock beats Scissors! Computer wins this round.";
      return;
    }
  } else if (computerChoice === "paper") {
    if (humanChoice === "scissors") {
      newsDiv.textContent = "Scissors beats Paper! Human wins this round.";
      return;
    } else if (humanChoice === "rock") {
      newsDiv.textContent = "Paper beats Rock! Computer wins this round.";
      return;
    }
  } else if (computerChoice === "scissors") {
    if (humanChoice === "rock") {
      newsDiv.textContent = "Rock beats Scissors! Human wins this round.";
      return;
    } else if (humanChoice === "paper") {
      newsDiv.textContent = "Scissors beats Rock! Computer wins this round.";
      return;
    }
  }
}
