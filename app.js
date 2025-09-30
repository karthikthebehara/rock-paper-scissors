let userScore = 0;
let compScore = 0;
let round = 0;
let totalRounds = 0; 

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const uScore = document.querySelector("#user-score");
const cScore = document.querySelector("#comp-score");
const roundDisplay = document.querySelector("#round");
const roundsSelect = document.querySelector("#rounds-select");
const startBtn = document.querySelector("#start-btn");
choices.forEach(choice => choice.style.pointerEvents = "none");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx]

}
const drawGame = () => {
    //console.log("Game was draw");
    msg.innerText = "Its a Draw";
    msg.style.backgroundColor = "#f1c40f";
}
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        //console.log("You Win");
        userScore++;
        uScore.innerText = userScore;
        msg.innerText = `You won! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#2ecc71";
    } else {
        //console.log("You loose");
        compScore++;
        cScore.innerText = compScore;
        msg.innerText = `You lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#e74c3c";
    }
}

const checkGameOver = () => {
    if (round === totalRounds) {
        choices.forEach(choice => choice.style.pointerEvents = "none"); // stop game

        if (userScore > compScore) {
            msg.innerText = ` Game Over! You win ${userScore} - ${compScore}`;
            msg.style.backgroundColor = "green";
        } else if (compScore > userScore) {
            msg.innerText = `Game Over! Computer wins ${compScore} - ${userScore}`;
            msg.style.backgroundColor = "red";
        } else {
            msg.innerText = ` Game Over! It's a tie ${userScore} - ${compScore}`;
            msg.style.backgroundColor = "yellow";
        }
    }
};

const playGame = (userChoice) => {
    
    console.log("User choice =", userChoice);

    const compChoice = genCompChoice();
    console.log("Computer choice =", compChoice);
    
    round++;
    roundDisplay.innerText = `Round: ${round}/${totalRounds}`;

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } 
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } 
        else if (userChoice === "scissors") {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }


    checkGameOver();
};

startBtn.addEventListener("click", ()=>{
    totalRounds = parseInt(roundsSelect.value);
    round = 0;
    userScore = 0;
    compScore = 0;
    uScore.innerText = userScore;
    cScore.innerText = compScore;
    roundDisplay.innerText = `Round: 0/${totalRounds}`;
    msg.innerText = "Game started! Make your move!";
    msg.style.backgroundColor = "lightblue";

    choices.forEach(choice => choice.style.pointerEvents = "auto");
})
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");


        playGame(userChoice);
    });
});