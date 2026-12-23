import APIClient, { userConfig } from './client.js';
import { endpoints } from './endpoints.js';
import { convertFromAPI } from './schemas.js';

// Fetch all boards
export const getAllBoards = async () => {
  const boards = await APIClient.get(endpoints.boards);
  return boards.map((board) => convertFromAPI(board, 'board'));
};

// Create a new board owned by the user with this email
export const createBoard = async (title, email) => {
  const board = await APIClient.post(endpoints.boards, { title }, {}, userConfig(email));
  return board ? convertFromAPI(board, 'board') : null;
};
