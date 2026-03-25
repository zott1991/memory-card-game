export function WinMessage({ moves, onReset }) {
  return (
    <div className="win-message">
      <h2>You Win!</h2>
      <p>You matched all the cards in {moves} moves.</p>
      <button type="button" onClick={onReset}>
        New Game
      </button>
    </div>
  );
}
