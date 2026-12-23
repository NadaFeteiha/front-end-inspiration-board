import { useEffect, useState } from 'react';
import { createCard, getCardsByBoard } from '../../api/index.js';

// Loads the cards of the selected board and exposes card actions.
// Cards are stored with the board they belong to, so a previous board's
// cards are never shown while the next board's cards are loading.
const useCards = (boardId, userEmail) => {
  const [loaded, setLoaded] = useState({ boardId: null, cards: [] });
  const cards = loaded.boardId === boardId ? loaded.cards : [];

  useEffect(() => {
    if (boardId === null) return;

    // Ignore responses for a board that is no longer selected
    let ignore = false;
    getCardsByBoard(boardId, userEmail).then((loadedCards) => {
      if (!ignore) setLoaded({ boardId, cards: loadedCards });
    });
    return () => {
      ignore = true;
    };
  }, [boardId, userEmail]);

  // Apply a change to the cards list only if it still belongs to this board
  const updateCards = (update) => {
    setLoaded((prev) =>
      prev.boardId === boardId ? { ...prev, cards: update(prev.cards) } : prev,
    );
  };

  const addCard = async (message) => {
    const newCard = await createCard(message, boardId, userEmail);
    if (newCard) {
      updateCards((prevCards) => [...prevCards, newCard]);
    }
  };

  return { cards, addCard };
};

export default useCards;
