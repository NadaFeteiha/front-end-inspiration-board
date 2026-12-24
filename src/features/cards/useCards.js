import { useEffect, useState } from 'react';
import { createCard, deleteCard, getCardsByBoard, toggleCardLike } from '../../api/index.js';

const useCards = (boardId, userEmail) => {
  const [loaded, setLoaded] = useState({ boardId: null, cards: [] });
  const cards = loaded.boardId === boardId ? loaded.cards : [];

  useEffect(() => {
    if (boardId === null) return;

    let ignore = false;
    getCardsByBoard(boardId, userEmail).then((loadedCards) => {
      if (!ignore) setLoaded({ boardId, cards: loadedCards });
    });
    return () => {
      ignore = true;
    };
  }, [boardId, userEmail]);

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
    return Boolean(newCard);
  };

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
