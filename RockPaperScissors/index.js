const choices = ["Rock", "Paper", "Scissors"];
let humanScore = 0;
let computerScore = 0;

playGame();

function getHumanChoices() {
    let humanInput = prompt("Rock, Paper, Scissors");
    return humanInput.charAt(0).toUpperCase() + humanInput.slice(1).toLowerCase();
}

function getComputerChoices() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function playGame() {

    for (let i = 1; i <= 5; i++) {
        const humanSelection = getHumanChoices();
        const computerSelection = getComputerChoices();
        console.log(humanSelection);
        console.log(computerSelection);
        playRound(humanSelection, computerSelection)
    }

    if (humanScore > computerScore) {
        alert("You won the game with a score of " + humanScore + "-" + computerScore + "!")
    } else if (humanScore < computerScore) {
        alert("You lost with a score of " + humanScore + "-" + computerScore + "!")
    } else {
        alert("Its a draw " + humanScore + "-" + computerScore)
    }
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("Its a Tie!")
        } else if (humanChoice === "Rock" && computerChoice === "Scissors" || humanChoice === "Paper" && computerChoice === "Rock" || humanChoice === "Scissors" && computerChoice === "Paper") {
            humanScore++;
            console.log("You Win!")
        } else {
            computerScore++;
            console.log("You Lose!")
        }
        console.log("Player points: " + humanScore + " Computer points: " + computerScore);
    }
}




