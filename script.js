const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;
let drawScore = 0;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return combination;
        }
    }

    return null;
}

function updateScoreboard() {

    document.getElementById("scoreX").textContent = scoreX;
    document.getElementById("scoreO").textContent = scoreO;
    document.getElementById("drawScore").textContent = drawScore;

}

function handleCellClick(event) {

    const cell = event.target;
    const index = Number(cell.dataset.index);

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.disabled = true;

    const winningCombination = checkWinner();

    if (winningCombination) {

        statusText.textContent = `Player ${currentPlayer} Wins!`;

        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        if (currentPlayer === "X") {
            scoreX++;
        } else {
            scoreO++;
        }

        updateScoreboard();
        return;
    }

    if (!board.includes("")) {

        statusText.textContent = "It's a Draw!";
        gameActive = false;
        drawScore++;

        updateScoreboard();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

}

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("winner");

    });

    statusText.textContent = "Player X's Turn";

}

function resetScores() {

    scoreX = 0;
    scoreO = 0;
    drawScore = 0;

    updateScoreboard();
    restartGame();

}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);

resetBtn.addEventListener("click", resetScores);

updateScoreboard();
restartGame();