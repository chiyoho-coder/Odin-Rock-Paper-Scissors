let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function getHumanChoice() {
    let userInput = prompt("Enter your selection (rock, paper or scissors):");
    if (!userInput) return getHumanChoice();

    userInput = userInput.toLowerCase();

    if (userInput === "rock" || userInput === "paper" || userInput === "scissors") {
        return userInput;
    } else {
        console.log("Invalid selection, please re-enter..");
        return getHumanChoice();
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`Hòa! Cả hai cùng chọn ${humanChoice}`);
        return;
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(`Bạn thắng! ${humanChoice} thắng ${computerChoice}`);
    } else {
        computerScore++;
        console.log(`Máy thắng! ${computerChoice} thắng ${humanChoice}`);
    }
    
    console.log(`Điểm hiện tại: Bạn ${humanScore} - ${computerScore} Máy`);
}

function playGame() {
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log("===== KẾT QUẢ CUỐI CÙNG =====");
    console.log(`Tổng điểm: Bạn ${humanScore} - ${computerScore} Máy`);

    if (humanScore > computerScore) {
        console.log("Bạn thắng chung cuộc!");
    } else if (computerScore > humanScore) {
        console.log("Máy thắng chung cuộc!");
    } else {
        console.log("KẾT QUẢ: Hòa chung cuộc!");
    }
}

playGame();