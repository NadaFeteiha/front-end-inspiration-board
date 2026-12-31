import { useEffect, useState } from 'react';
import { createBoard, getAllBoards } from '../../api/index.js';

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

  return { boards, addBoard };
};

export default useBoards;
