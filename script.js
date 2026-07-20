const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("highScore");
const restartButton = document.getElementById("restartBtn");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake;
let food;
let score;
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
let direction;
let gameSpeed;
let gameLoop;

highScoreElement.textContent = highScore;

function startGame() {

    snake = [
        { x: 10, y: 10 }
    ];

    direction = {
        x: 1,
        y: 0
    };

    score = 0;
    gameSpeed = 150;

    scoreElement.textContent = score;

    createFood();

    clearInterval(gameLoop);
    gameLoop = setInterval(updateGame, gameSpeed);

}

function createFood() {

    let validPosition = false;

    while (!validPosition) {

        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };

        validPosition = !snake.some(part =>
            part.x === food.x && part.y === food.y
        );

    }

}

function updateGame() {

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= tileCount ||
        head.y >= tileCount ||
        snake.some(part => part.x === head.x && part.y === head.y)
    ) {
        gameOver();
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {

        score++;
        scoreElement.textContent = score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("snakeHighScore", highScore);
            highScoreElement.textContent = highScore;
        }

        createFood();

        if (gameSpeed > 70 && score % 5 === 0) {
            gameSpeed -= 10;
            clearInterval(gameLoop);
            gameLoop = setInterval(updateGame, gameSpeed);
        }

    } else {

        snake.pop();

    }

    drawGame();

}

function drawGame() {

    ctx.fillStyle = "#fffaf8";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#800020" : "#b22222";

        ctx.fillRect(
            part.x * gridSize + 2,
            part.y * gridSize + 2,
            gridSize - 4,
            gridSize - 4
        );

    });

    ctx.beginPath();
    ctx.fillStyle = "#2e8b57";
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        7,
        0,
        Math.PI * 2
    );
    ctx.fill();

}

function gameOver() {

    clearInterval(gameLoop);

    setTimeout(() => {

        alert("Game Over!\n\nYour Score : " + score);

    }, 100);

}

document.addEventListener("keydown", function (event) {

    switch (event.key) {

        case "ArrowUp":
            if (direction.y !== 1) {
                direction = { x: 0, y: -1 };
            }
            break;

        case "ArrowDown":
            if (direction.y !== -1) {
                direction = { x: 0, y: 1 };
            }
            break;

        case "ArrowLeft":
            if (direction.x !== 1) {
                direction = { x: -1, y: 0 };
            }
            break;

        case "ArrowRight":
            if (direction.x !== -1) {
                direction = { x: 1, y: 0 };
            }
            break;

    }

});

restartButton.addEventListener("click", startGame);

startGame();