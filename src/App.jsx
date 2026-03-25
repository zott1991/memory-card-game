import { GameHeader } from "./components/GameHeader";
import { WinMessage } from "./components/WinMessage";
import { Card } from "./components/Card";
import { useGameLogic } from "./hooks/useGameLogic";

const cardValues = [
  "🍏",
  "🍉",
  "🍒",
  "🍅",
  "🍐",
  "🍌",
  "🍇",
  "🍓",
  "🍏",
  "🍉",
  "🍒",
  "🍅",
  "🍐",
  "🍌",
  "🍇",
  "🍓",
];

function App() {
  const {
    cards,
    score,
    moves,
    handleCardClick,
    isGameComplete,
    initializeGame,
  } = useGameLogic(cardValues);

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {isGameComplete && (
        <WinMessage moves={moves} onReset={initializeGame} />
      )}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
