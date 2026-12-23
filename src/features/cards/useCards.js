import { useEffect, useState } from 'react';
import { createCard, deleteCard, getCardsByBoard, toggleCardLike } from '../../api/index.js';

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

  // The backend has a single toggle endpoint, so only call it when the
  // card is not already in the wanted state. Returns true on success.
  const setLiked = async (cardId, liked) => {
    const card = cards.find((c) => c.cardId === cardId);
    if (!card) return false;
    if (card.likedByMe === liked) return true;

    const updatedCard = await toggleCardLike(cardId, userEmail);
    if (!updatedCard) return false;
    updateCards((prevCards) =>
      prevCards.map((c) => (c.cardId === cardId ? updatedCard : c)),
    );
    return true;
  };

  const likeCard = (cardId) => setLiked(cardId, true);
  const unlikeCard = (cardId) => setLiked(cardId, false);

  // Returns true on success; fails (403) unless the user made the card or owns the board
  const removeCard = async (cardId) => {
    const deleted = await deleteCard(cardId, userEmail);
    if (deleted) {
      updateCards((prevCards) => prevCards.filter((c) => c.cardId !== cardId));
    }
    return deleted;
  };

  return { cards, addCard, likeCard, unlikeCard, removeCard };
};

export default useCards;
