let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};
getScore(score);
/*
      if (!score) {
        score = {
          wins: 0,
          losses: 0,
          ties: 0
        };
      }
      */

function getScore(score) {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

let autoPlayButton = document.querySelector(".js-auto-play-button");
console.log();
let isAutoPlaying = false;
let intervalId;
function autoplay() {
  if (!isAutoPlaying) {
    autoPlayButton.innerHTML = `Stop Play`;
    isAutoPlaying = true;
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
  } else {
    autoPlayButton.innerHTML = `Auto Play`;
    isAutoPlaying = false;
    clearInterval(intervalId);
  }
}
document.querySelector(".rock-button").addEventListener("click", () => {
  playGame("rock");
});
document.querySelector(".paper-button").addEventListener("click", () => {
  playGame("paper");
});
document.querySelector(".scissors-button").addEventListener("click", () => {
  playGame("scissors");
});
document.body.addEventListener("keydown", (event) => {
  if (event.key == "r") {
    playGame("rock");
  }
  if (event.key == "p") {
    playGame("paper");
  }
  if (event.key == "s") {
    playGame("scissors");
  }
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You lose.";
    } else if (computerMove === "paper") {
      result = "You win.";
    } else if (computerMove === "scissors") {
      result = "Tie.";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissors") {
      result = "You lose.";
    }
  } else if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "You lose.";
    } else if (computerMove === "scissors") {
      result = "You win.";
    }
  }

  if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.losses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));
  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(".js-moves").innerHTML =
    ` You <img src="images/${playerMove}-emoji.png" alt="" class="move-icon" /> <img src="images/${computerMove}-emoji.png" alt="" class="move-icon" /> Computer `;
  getScore(score);
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}
