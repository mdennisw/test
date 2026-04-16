const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]              // diagonals
];

function checkWinner() {
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], pattern };
        }
    }
    if (board.every(cell => cell !== '')) {
        return { winner: null, pattern: null };
    }
    return null;
}

function handleClick(e) {
    const index = e.target.dataset.index;
    if (gameOver || board[index]) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase(), 'taken');

    const result = checkWinner();
    if (result) {
        gameOver = true;
        if (result.winner) {
            status.textContent = `Player ${result.winner} wins!`;
            result.pattern.forEach(i => cells[i].classList.add('winning'));
        } else {
            status.textContent = "It's a draw!";
        }
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
}

function restart() {
    board = Array(9).fill('');
    currentPlayer = 'X';
    gameOver = false;
    status.textContent = "Player X's turn";
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restart);
