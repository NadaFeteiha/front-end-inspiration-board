import { useEffect, useState } from 'react';
import {
  createBoard,
  getAllBoards,
  uploadBoardImage,
} from '../../api/index.js';

const useBoards = (userEmail) => {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    let ignore = false;
    getAllBoards().then((loadedBoards) => {
      if (!ignore) setBoards(loadedBoards);
    });
    return () => {
      ignore = true;
    };
  }, []);

  const addBoard = async (title) => {
    const newBoard = await createBoard(title, userEmail);
    if (newBoard) {
      setBoards((prevBoards) => [...prevBoards, newBoard]);
    }
    return Boolean(newBoard);
  };

  const updateBoardImage = async (boardId, file) => {
    const updatedBoard = await uploadBoardImage(boardId, file, userEmail);
    if (updatedBoard) {
      setBoards((prevBoards) =>
        prevBoards.map((board) =>
          board.boardId === updatedBoard.boardId ? updatedBoard : board,
        ),
      );
    }
    return Boolean(updatedBoard);
  };

  return { boards, addBoard, updateBoardImage };
};

export default useBoards;
