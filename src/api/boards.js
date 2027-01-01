import APIClient, { userConfig } from './client.js';
import { endpoints } from './endpoints.js';
import { convertFromAPI } from './schemas.js';

export const getAllBoards = async () => {
  const boards = await APIClient.get(endpoints.boards);
  return boards.map((board) => convertFromAPI(board, 'board'));
};

export const createBoard = async (title, email) => {
  const board = await APIClient.post(
    endpoints.boards,
    { title },
    {},
    userConfig(email),
  );
  return board ? convertFromAPI(board, 'board') : null;
};

export const uploadBoardImage = async (boardId, file, email) => {
  const board = await APIClient.post(
    endpoints.boardImageUpload,
    file,
    { boardId },
    userConfig(email),
    { rejectOnError: true },
  );
  return board ? convertFromAPI(board, 'board') : null;
};
