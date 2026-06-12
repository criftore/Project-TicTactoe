const gameBoard = (function () {
  let table = [];
  let rows = 3;
  let cols = 3;
  function getTable() {
    return table;
  }
  function markCell(row, col, mark) {
    if (table[row][col] == 0) {
      table[row][col] = mark;
      return true;
    } else {
      return false;
    }
  }
  function resetTable() {
    table = [];
    for (let row = 0; row < rows; row++) {
      let rowTable = [];
      for (let col = 0; col < cols; col++) {
        rowTable.push(0);
      }
      table.push(rowTable);
    }
  }
  resetTable();
  return { getTable, markCell, resetTable };
})();

function factoryPlayers(name, mark) {
  return { name, mark };
}

function fullScore() {
  let p1 = 0;
  let p2 = 0;
  let tie = 0;

  const incP1 = () => p1++;
  const incP2 = () => p2++;
  const incTie = () => tie++;

  const getScore = () => ({ p1, p2, tie });

  return { incP1, incP2, incTie, getScore };
}

const gameSystem = (function () {
  let rows = 3;
  let cols = 3;
  let totalRound = 1;
  let activePlayer;

  const player1 = factoryPlayers("Alpa", "X");
  const player2 = factoryPlayers("Beta", "O");

  const scoreBoard = fullScore();

  function firstTurn() {
    if (totalRound % 2 !== 0) {
      activePlayer = player1;
    } else {
      activePlayer = player2;
    }
  }
  firstTurn();

  function nextTurn() {
    if (activePlayer === player1) {
      activePlayer = player2;
    } else {
      activePlayer = player1;
    }
  }

  function playRound(row, col) {
    let moveTrue = gameBoard.markCell(row, col, activePlayer.mark);

    if (moveTrue) {
      if (winResult()) {
        console.log(`${getActivePlayer().name} menang, permainan berakhir`);
        if (activePlayer === player1) {
          scoreBoard.incP1();
        } else {
          scoreBoard.incP2();
        }
        const currentScore = scoreBoard.getScore();
        console.log(
          `Skor - ${player1.name}: ${currentScore.p1} | ${player2.name}: ${currentScore.p2} | Seri: ${currentScore.tie}`,
        );
        nextRound();
      } else if (tieCheck()) {
        console.log("Game berakhir seri");
        scoreBoard.incTie();
        const currentScore = scoreBoard.getScore();
        console.log(
          `Skor - ${player1.name}: ${currentScore.p1} | ${player2.name}: ${currentScore.p2} | Seri: ${currentScore.tie}`,
        );
        nextRound();
      } else {
        nextTurn();
      }
    } else {
      console.log("Kotak sudah terisi");
    }
  }
  function getActivePlayer() {
    return activePlayer;
  }

  function winResult() {
    const table = gameBoard.getTable();
    for (let row = 0; row < rows; row++) {
      if (
        table[row][0] !== 0 &&
        table[row][1] === table[row][0] &&
        table[row][2] === table[row][1]
      ) {
        return true;
      }
    }
    for (let col = 0; col < cols; col++) {
      if (
        table[0][col] !== 0 &&
        table[1][col] === table[0][col] &&
        table[2][col] === table[1][col]
      ) {
        return true;
      }
    }
    if (
      table[0][0] !== 0 &&
      table[1][1] === table[0][0] &&
      table[2][2] === table[1][1]
    ) {
      return true;
    }
    if (
      table[0][2] !== 0 &&
      table[1][1] === table[0][2] &&
      table[2][0] === table[1][1]
    ) {
      return true;
    }
  }

  function tieCheck() {
    const table = gameBoard.getTable();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (table[r][c] === 0) {
          return false;
        }
      }
    }
    return true;
  }

  function nextRound() {
    let response = confirm("Permainan selesai! Apa kamu ingin bermain lagi?");

    if (response) {
      gameBoard.resetTable();
      totalRound++;
      firstTurn();
      console.log("--- GAME DI-RESET! SILAHKAN DIMULAI LAGI ---");
      console.table(gameBoard.getTable());
    } else {
      console.log("Terima kasih sudah bermain");
    }
  }

  return { getActivePlayer, playRound, getScore: scoreBoard.getScore };
})();
