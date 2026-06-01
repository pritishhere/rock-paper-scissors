console.log("Hello World")
// 1. Move scores to the top (Global Scope)
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const randomNum = Math.random();
    if (randomNum < 0.33) return "rock";
    else if (randomNum < 0.66) return "paper";
    else return "scissors";
}

function getHumanChoice() {
    return prompt("Enter rock, paper, or scissors:").toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}

function playGame() {
    // Round 1
    playRound(getHumanChoice(), getComputerChoice());
    // Round 2
    playRound(getHumanChoice(), getComputerChoice());
    // Round 3
    playRound(getHumanChoice(), getComputerChoice());
    // Round 4
    playRound(getHumanChoice(), getComputerChoice());
    // Round 5
    playRound(getHumanChoice(), getComputerChoice());

    // Final result
    console.log("--- GAME OVER ---");
    console.log("Final Score: Human " + humanScore + " | Computer " + computerScore);
}

// 2. Start the game by calling the function
playGame();