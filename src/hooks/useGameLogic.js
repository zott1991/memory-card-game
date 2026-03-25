import { useCallback, useState } from "react";

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function buildDeck(cardValues) {
  const shuffled = shuffleArray(cardValues);
  return shuffled.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));
}

export function useGameLogic(cardValues) {
  const [cards, setCards] = useState(() => buildDeck(cardValues));
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const initializeGame = useCallback(() => {
    setCards(buildDeck(cardValues));
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedIds([]);
  }, [cardValues]);

  const handleCardClick = useCallback(
    (card) => {
      if (
        card.isFlipped ||
        card.isMatched ||
        isLocked ||
        flippedIds.length === 2
      ) {
        return;
      }

      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c))
      );

      if (flippedIds.length === 0) {
        setFlippedIds([card.id]);
        return;
      }

      const firstId = flippedIds[0];
      const firstCard = cards.find((c) => c.id === firstId);
      if (!firstCard) {
        setFlippedIds([]);
        return;
      }

      setFlippedIds([firstId, card.id]);
      setIsLocked(true);
      setMoves((m) => m + 1);

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((s) => s + 1);
          setCards((prev) =>
            prev.map((c) => ({
              ...c,
              isMatched:
                c.isMatched || c.id === firstCard.id || c.id === card.id,
            }))
          );
          setFlippedIds([]);
          setIsLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstCard.id || c.id === card.id
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedIds([]);
          setIsLocked(false);
        }, 1000);
      }
    },
    [cards, flippedIds, isLocked]
  );

  const isGameComplete =
    matchedCards.length === cardValues.length && cardValues.length > 0;

  return {
    cards,
    score,
    moves,
    isLocked,
    handleCardClick,
    isGameComplete,
    initializeGame,
  };
}
