let boxes = document.querySelectorAll('.box');
let msg = document.getElementById('msg');
let newBtn = document.getElementById('newBtn');
let resetBtn = document.getElementById('resetBtn');
let msgContainer = document.querySelector('.msgContainer');
let container = document.querySelector('.container');

let turnO = true; // true = O turn, false = X turn
let count = 0; // Track the total number of moves
msg.innerText = "O's Turn";

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (turnO) {
            btn.innerText = 'O';
            turnO = false;
            msg.innerText = "X's Turn";
        } else {
            btn.innerText = 'X';
            turnO = true;
            msg.innerText = "O's Turn";
        }
        btn.disabled = true;
        count++; // Increment move tracker on every click

        // Check if there is a winner
        let isWinner = checkWin();

        // If 9 moves are made and there is no winner, declare a draw
        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

const gameDraw = () => {
    msg.innerText = `Game was a Draw.`;
    newBtn.classList.remove('hide');
    container.classList.add('gone');
    resetBtn.classList.add("remove");
};

const checkWin = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== '' && pos1Val === pos2Val && pos2Val === pos3Val) {
            boxes.forEach((btn) => btn.disabled = true);
            msg.innerText = `${pos1Val} is the Winner!`;
            newBtn.classList.remove('hide');
            container.classList.add('gone');
            resetBtn.classList.add("remove");
            return true; // Return true if someone won
        }
    }
    return false; // Return false if no one has won yet
};

// Reset game state helper
const resetGame = () => {
    turnO = true;
    count = 0; // Reset move counter
    boxes.forEach((btn) => {
        btn.innerText = '';
        btn.disabled = false;
    });
    newBtn.classList.add('hide');
    container.classList.remove('gone');
    resetBtn.classList.remove("remove");
    msg.innerText = "O's Turn";
};

resetBtn.addEventListener('click', resetGame);
newBtn.addEventListener('click', resetGame);
