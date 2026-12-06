console.log("Script loaded...");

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
  console.log("You have chosen " + choice);
}
