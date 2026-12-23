import APIClient, { userConfig } from './client.js';
import { endpoints } from './endpoints.js';
import { convertFromAPI } from './schemas.js';

// Fetch a board's cards. Sending the email lets the backend fill in liked_by_me.
export const getCardsByBoard = async (boardId, email) => {
  const cards = await APIClient.get(endpoints.boardCards, { boardId }, userConfig(email));
  return cards.map((card) => convertFromAPI(card, 'card'));
};

// Create a new card on a board
export const createCard = async (message, boardId, email) => {
  const card = await APIClient.post(
    endpoints.boardCards,
    { message },
    { boardId },
    userConfig(email),
  );
  return card ? convertFromAPI(card, 'card') : null;
};

// Toggle the user's like on a card; returns the updated card
export const toggleCardLike = async (cardId, email) => {
  const card = await APIClient.patch(endpoints.cardLike, {}, { cardId }, userConfig(email));
  return card ? convertFromAPI(card, 'card') : null;
};

// Delete a card (allowed for its creator or the board owner); returns true on success
export const deleteCard = async (cardId, email) =>
  APIClient.delete(endpoints.card, { cardId }, userConfig(email));
