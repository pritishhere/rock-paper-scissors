let humanScore = 0;
let computerScore = 0;

// Select elements from the DOM
const roundResult = document.querySelector('#round-result');
const scoreDisplay = document.querySelector('#score');

function getComputerChoice() {
    const randomNum = Math.random();
    if (randomNum < 0.33) return "rock";
    else if (randomNum < 0.66) return "paper";
    else return "scissors";
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        roundResult.textContent = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        roundResult.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    } else {
        roundResult.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    // Update the score display
    scoreDisplay.textContent = `Player: ${humanScore} - Computer: ${computerScore}`;

    // Check for 5 points
    if (humanScore === 5 || computerScore === 5) {
        const winner = humanScore === 5 ? "Player wins the game!" : "Computer wins the game!";
        roundResult.textContent = `GAME OVER: ${winner}`;
        humanScore = 0; // Reset
        computerScore = 0;
    }
}

// Add Event Listeners to all buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        playRound(button.id, getComputerChoice());
    });
});