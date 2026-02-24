import { createSignal, Index } from "solid-js";
import "./App.css";
import Queue from "yocto-queue";
//to do : faire disparaire les coups apres le 6e coup
function App() {
  const [board, setBoard] = createSignal(["", "", "", "", "", "", "", "", ""]);
  const [currentPlayer, setCurrentPlayer] = createSignal("X");
  const [winner, setWinner] = createSignal(null);

  let playQueue = new Queue();
  const [size, setSize] = createSignal(0);
  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (currentBoard) => {
    for (const combo of winningCombos) {
      const [a, b, c] = combo;

      if (
        currentBoard[a] !== "" &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }
    return null;
  };

  const handlePlay = (index) => {
    if (board()[index] !== "" || winner() !== null) {
      return;
    }

    const newBoard = [...board()];
    if (playQueue.size >= 6) {
      const oldestIndex = playQueue.dequeue();
      setSize(size()-1);
      newBoard[oldestIndex] = "";
    }

    newBoard[index] = currentPlayer();
    playQueue.enqueue(index);

    setBoard(newBoard);
    setSize(size()+1);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
    } else {
      setCurrentPlayer(currentPlayer() === "X" ? "O" : "X");
    }
  };

  return (
    <div class="game-container">
      <h1>Morpion</h1>

      <h2>
        Jeu : {winner() !== null ? "Terminé" : "En cours"}
        {winner() === null && `, au tour de ${currentPlayer()}`}
      </h2>

      <div
        class={winner() === "X" ? "red" : winner() === "O" ? "blue" : "white"}
      >
        {winner() === "Nul" && <h3>Match Nul !</h3>}
        {winner() !== null && winner() !== "Nul" && (
          <h3>Le gagnant est {winner()} 🎉</h3>
        )}
      </div>

      <div class="board">
        <Index each={board()}>
          {(cell, index) => (
            <button class="cell" onClick={() => handlePlay(index)}>
              {cell()}
            </button>
          )}
        </Index>
      </div>

      <button
        class="reset"
        onClick={() => {
          setBoard(["", "", "", "", "", "", "", "", ""]);
          setCurrentPlayer("X");
          setWinner(null);
          playQueue.clear();
          setSize(0);
        }}
      >
        Recommencer
      </button>
      <h2>taille de la queue : {size()}</h2>
    </div>
   
  );
}

export default App;
