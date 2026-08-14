const board = document.querySelector("#puzzle-board");
const moveCount = document.querySelector("#move-count");
const gameStatus = document.querySelector("#game-status");
const newGameButton = document.querySelector("#new-game");

const solvedPuzzle = [1, 2, 3, 4, 5, 6, 7, 8, null];
let puzzle = [...solvedPuzzle];
let moves = 0;
let isComplete = false;

function render() {
  board.replaceChildren();

  puzzle.forEach((value, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = value === null ? "tile empty" : "tile";
    tile.textContent = value ?? "";
    tile.disabled = value === null || isComplete;
    tile.setAttribute("role", "gridcell");
    tile.setAttribute("aria-label", value === null ? "빈칸" : `숫자 ${value}`);
    tile.addEventListener("click", () => moveTile(index));
    board.append(tile);
  });

  moveCount.textContent = moves;
}

function getNeighbors(index) {
  const row = Math.floor(index / 3);
  const column = index % 3;
  const neighbors = [];

  if (row > 0) neighbors.push(index - 3);
  if (row < 2) neighbors.push(index + 3);
  if (column > 0) neighbors.push(index - 1);
  if (column < 2) neighbors.push(index + 1);

  return neighbors;
}

function moveTile(index) {
  if (isComplete) return;

  const emptyIndex = puzzle.indexOf(null);
  if (!getNeighbors(emptyIndex).includes(index)) return;

  [puzzle[index], puzzle[emptyIndex]] = [puzzle[emptyIndex], puzzle[index]];
  moves += 1;

  if (puzzle.every((value, position) => value === solvedPuzzle[position])) {
    isComplete = true;
    gameStatus.textContent = `완성했습니다! 총 ${moves}번 움직였어요.`;
    gameStatus.classList.add("complete");
  } else {
    gameStatus.textContent = "좋아요. 계속 맞춰보세요.";
  }

  render();
}

function shufflePuzzle() {
  let previousEmptyIndex = -1;

  for (let step = 0; step < 120; step += 1) {
    const emptyIndex = puzzle.indexOf(null);
    const candidates = getNeighbors(emptyIndex).filter((index) => index !== previousEmptyIndex);
    const nextIndex = candidates[Math.floor(Math.random() * candidates.length)];

    [puzzle[nextIndex], puzzle[emptyIndex]] = [puzzle[emptyIndex], puzzle[nextIndex]];
    previousEmptyIndex = emptyIndex;
  }

  if (puzzle.every((value, position) => value === solvedPuzzle[position])) {
    shufflePuzzle();
  }
}

function startNewGame() {
  puzzle = [...solvedPuzzle];
  moves = 0;
  isComplete = false;
  gameStatus.textContent = "타일을 눌러 게임을 시작하세요.";
  gameStatus.classList.remove("complete");
  shufflePuzzle();
  render();
}

function moveWithKeyboard(key) {
  const emptyIndex = puzzle.indexOf(null);
  const emptyRow = Math.floor(emptyIndex / 3);
  const emptyColumn = emptyIndex % 3;
  let tileIndex = -1;

  if (key === "ArrowUp" && emptyRow < 2) tileIndex = emptyIndex + 3;
  if (key === "ArrowDown" && emptyRow > 0) tileIndex = emptyIndex - 3;
  if (key === "ArrowLeft" && emptyColumn < 2) tileIndex = emptyIndex + 1;
  if (key === "ArrowRight" && emptyColumn > 0) tileIndex = emptyIndex - 1;

  if (tileIndex !== -1) {
    moveTile(tileIndex);
  }
}

newGameButton.addEventListener("click", startNewGame);
document.addEventListener("keydown", (event) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    moveWithKeyboard(event.key);
  }
});

startNewGame();
