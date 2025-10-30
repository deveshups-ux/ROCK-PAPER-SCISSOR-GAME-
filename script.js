let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const play = document.querySelector("#text");
const userPoint = document.querySelector("#user-score");
const comPoint = document.querySelector("#comp-score");

const compChoice = () => {
  let choice = ["rock", "paper", "scissor"];
  let ranIdx = Math.floor(Math.random() * 3);
  return choice[ranIdx];
};

setTimeout(() => {
  play.innerText = "PLAY YOUR MOVE AGAIN";
  play.style.backgroundColor = "";
}, 2000);

// setInterval(() => {
//   play.innerText = "PLAY YOUR MOVE AGAIN";
//   play.style.backgroundColor = "";
// }, 2000);

const drawGame = () => {
  console.log("GAME IS DRAW");
  play.innerText = "MATCH DRAW TRY AGAIN";
  play.style.backgroundColor = "aqua";
};

let showWinner = (userWin, userChoice, comChoice) => {
  if (userWin) {
    userScore++;
    userPoint.innerText = userScore;
    console.log("YOU WON 😎");
    play.innerText = `your ${userChoice} beats computer ${comChoice} 😎🤷`;
    play.style.backgroundColor = "green";
  } else {
    compScore++;
    comPoint.innerText = compScore;
    console.log("YOU LOSE 😥");
    play.innerText = `computer ${comChoice} beats your ${userChoice} 😓😭`;
    play.style.backgroundColor = "red";
  }
};

const stGame = (userChoice) => {
  console.log("USER SELECT =", userChoice);

  let comChoice = compChoice();
  console.log("COMPUTER SELECT = ", comChoice);

  if (userChoice === comChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //paper scissor
      userWin = comChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock scissor
      userWin = comChoice === "rock" ? true : false;
    } else {
      userWin = comChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, comChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    stGame(userChoice);
    setTimeout();
  });
});
