const userScore = 0;
const compScore = 0;

const choices = document.querySelectorAll(".choice");
const play = document.querySelector("#text");
// console.log(choices);

const compChoice = () => {
  let choice = ["rock", "paper", "scissor"];
  let ranIdx = Math.floor(Math.random() * 3);
  return choice[ranIdx];
};

const drawGame = () => {
  console.log("GAME IS DRAW");
};

const stGame = (userChoice) => {
  console.log("USER SELECT =", userChoice);

  let comChoice = compChoice();
  console.log("COMPUTER SELECT = ", comChoice);

  if (userChoice === comChoice) {
    drawGame();
    text.innerText = "DRAW THE GAME";
    text.style.backgroundColor = "red";
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    stGame(userChoice);
  });
});
