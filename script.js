(() => {
  const boardEl = document.getElementById("board");
  const cells = Array.from(document.querySelectorAll(".cell"));
  const statusEl = document.getElementById("status");
  const resetBtn = document.getElementById("resetBtn");
  const vsPlayerBtn = document.getElementById("vsPlayerBtn");
  const vsCpuBtn = document.getElementById("vsCpuBtn");
  const player2Label = document.getElementById("player2Label");
  const scoreXEl = document.getElementById("scoreX");
  const scoreOEl = document.getElementById("scoreO");
  const scoreDrawEl = document.getElementById("scoreDraw");

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let board = Array(9).fill(null);
  let currentPlayer = "X";
  let gameActive = true;
  let vsCpu = false;

  const scores = { X: 0, O: 0, draw: 0 };

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function updateScoreboard() {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    scoreDrawEl.textContent = scores.draw;
  }

  function checkWinner(b) {
    for (const line of WIN_LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { winner: b[a], line };
      }
    }
    if (b.every((v) => v !== null)) {
      return { winner: "draw", line: null };
    }
    return null;
  }

  function renderCell(index) {
    const cell = cells[index];
    const value = board[index];
    cell.textContent = value || "";
    cell.classList.remove("x", "o");
    if (value === "X") cell.classList.add("x");
    if (value === "O") cell.classList.add("o");
    cell.disabled = !!value || !gameActive;
  }

  function renderBoard() {
    cells.forEach((_, i) => renderCell(i));
  }

  function handleResult(result) {
    if (result.winner === "draw") {
      setStatus("It's a draw!");
      scores.draw += 1;
    } else {
      const label = vsCpu && result.winner === "O" ? "CPU" : `Player ${result.winner}`;
      setStatus(`${label} wins!`);
      scores[result.winner] += 1;
      result.line.forEach((i) => cells[i].classList.add("win"));
    }
    updateScoreboard();
    gameActive = false;
    cells.forEach((cell) => (cell.disabled = true));
  }

  function makeMove(index, player) {
    if (board[index] || !gameActive) return;
    board[index] = player;
    renderCell(index);

    const result = checkWinner(board);
    if (result) {
      handleResult(result);
      return;
    }

    currentPlayer = player === "X" ? "O" : "X";
    updateTurnStatus();

    if (vsCpu && currentPlayer === "O" && gameActive) {
      setTimeout(cpuMove, 350);
    }
  }

  function updateTurnStatus() {
    if (vsCpu && currentPlayer === "O") {
      setStatus("CPU is thinking...");
    } else {
      setStatus(`Player ${currentPlayer}'s turn`);
    }
  }

  // Simple unbeatable CPU using minimax
  function cpuMove() {
    if (!gameActive) return;
    const bestMove = minimax(board, "O").index;
    makeMove(bestMove, "O");
  }

  function minimax(newBoard, player) {
    const availSpots = newBoard
      .map((v, i) => (v === null ? i : null))
      .filter((v) => v !== null);

    const result = checkWinner(newBoard);
    if (result) {
      if (result.winner === "X") return { score: -10 };
      if (result.winner === "O") return { score: 10 };
      if (result.winner === "draw") return { score: 0 };
    }

    const moves = [];
    for (const spot of availSpots) {
      const move = { index: spot };
      newBoard[spot] = player;

      if (player === "O") {
        const result = minimax(newBoard, "X");
        move.score = result.score;
      } else {
        const result = minimax(newBoard, "O");
        move.score = result.score;
      }

      newBoard[spot] = null;
      moves.push(move);
    }

    let bestMove;
    if (player === "O") {
      let bestScore = -Infinity;
      for (const move of moves) {
        if (move.score > bestScore) {
          bestScore = move.score;
          bestMove = move;
        }
      }
    } else {
      let bestScore = Infinity;
      for (const move of moves) {
        if (move.score < bestScore) {
          bestScore = move.score;
          bestMove = move;
        }
      }
    }
    return bestMove;
  }

  function resetBoard() {
    board = Array(9).fill(null);
    currentPlayer = "X";
    gameActive = true;
    cells.forEach((cell) => {
      cell.classList.remove("win");
    });
    renderBoard();
    updateTurnStatus();
  }

  function setMode(cpu) {
    vsCpu = cpu;
    vsCpuBtn.classList.toggle("active", cpu);
    vsPlayerBtn.classList.toggle("active", !cpu);
    player2Label.textContent = cpu ? "CPU" : "Player O";
    scores.X = 0;
    scores.O = 0;
    scores.draw = 0;
    updateScoreboard();
    resetBoard();
  }

  boardEl.addEventListener("click", (e) => {
    const cell = e.target.closest(".cell");
    if (!cell) return;
    const index = Number(cell.dataset.index);

    if (vsCpu && currentPlayer === "O") return; // block clicks during CPU turn
    makeMove(index, currentPlayer);
  });

  resetBtn.addEventListener("click", resetBoard);
  vsPlayerBtn.addEventListener("click", () => setMode(false));
  vsCpuBtn.addEventListener("click", () => setMode(true));

  // Initial render
  renderBoard();
  updateTurnStatus();
  updateScoreboard();
})();
