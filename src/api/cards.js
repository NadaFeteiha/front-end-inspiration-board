import APIClient, { userConfig } from './client.js';
import { endpoints } from './endpoints.js';
import { convertFromAPI } from './schemas.js';

export const getCardsByBoard = async (boardId, email) => {
  const cards = await APIClient.get(endpoints.boardCards, { boardId }, userConfig(email));
  return cards.map((card) => convertFromAPI(card, 'card'));
};

export const createCard = async (message, boardId, email) => {
  const card = await APIClient.post(
    endpoints.boardCards,
    { message },
    { boardId },
    userConfig(email),
  );
  return card ? convertFromAPI(card, 'card') : null;
};

export const toggleCardLike = async (cardId, email) => {
  const card = await APIClient.patch(endpoints.cardLike, {}, { cardId }, userConfig(email));
  return card ? convertFromAPI(card, 'card') : null;
};

export const deleteCard = async (cardId, email) =>
  APIClient.delete(endpoints.card, { cardId }, userConfig(email));
