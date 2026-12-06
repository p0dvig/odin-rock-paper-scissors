console.log("Script loaded...");

let humanScore = 0;
let computerScore = 0;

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

function getHumanChoice() {
  let choice = prompt("What is your choice").toLowerCase();
  return choice
}

function playRound(computerChoice, humanChoice) {
  if (computerChoice === humanChoice) {
    console.log("Draw! Play again.");
    return;
  }

  if (computerChoice === "rock") {
    if (humanChoice === "paper") {
      humanScore += 1;
      console.log("Paper beats Rock! Human wins this round.");
      return;
    } else if (humanChoice === "scissors") {
      computerScore += 1;
      console.log("Rock beats Scissors! Computer wins this round.");
      return;
    }
  } else if (computerChoice === "paper") {
    if (humanChoice === "scissors") {
      humanScore += 1;
      console.log("Scissors beats Paper! Human wins this round.");
      return;
    } else if (humanChoice === "rock") {
      computerScore += 1;
      console.log("Paper beats Rock! Computer wins this round.");
      return;
    }
  } else if (computerChoice === "scissors") {
    if (humanChoice === "rock") {
      humanScore += 1;
      console.log("Rock beats Scissors! Human wins this round.");
      return;
    } else if (humanChoice === "paper") {
      computerScore += 1;
      console.log("Scissors beats Rock! Computer wins this roun.d");
      return;
    }
  }
}

function playGame() {
  for (let i = 1; i <= 5; i++) {
    console.log("Round: " + i);

    let computerChoice = getComputerChoice();
    let humanChoice = getHumanChoice();

    playRound(computerChoice, humanChoice);
  }

  if (humanScore === computerScore){
    console.log("It's a Draw! Try again.");
  } else if (humanScore > computerScore) {
    console.log("You won!!! Amazing powers of observation :)");
  } else {
    console.log("You Lost! You are no match for the powers that be :(");
  }
}

playGame();
