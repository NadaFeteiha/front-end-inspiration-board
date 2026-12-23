import { useState, useEffect } from 'react';
import axios from 'axios';
import Boards from './components/Boards.jsx';
import './App.css';
import Cards from './components/Cards.jsx';

// Backend URL from environment variables
const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

// Fetch all boards from the backend API
const getAllBoardsAPI = async () => {
  try {
    const response = await axios.get(`${VITE_APP_BACKEND_URL}/boards`);
    return response.data;
  } catch (error) {
    console.error('Error fetching boards:', error);
    return [];
  }
};

// Convert API board data to the desired frontend format
const convertFromAPI = (apiBoard) => {
  const newBoard = {
    ...apiBoard,
    title: apiBoard.title ? apiBoard.title : 'Untitled Board',
    owner: apiBoard.owner ? apiBoard.owner : 'Unknown Owner',
    boardId: apiBoard.board_id ? apiBoard.board_id : null,
  };
  delete newBoard.board_id;
  return newBoard;
};

function App() {
  // State to hold the list of boards and the selected board
  const [boardsData, setBoardsData] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  const getAllBoards = async () => {
    const boards = await getAllBoardsAPI();
    const convertedBoards = boards.map(convertFromAPI);
    setBoardsData(convertedBoards);
  };

  // Fetch boards when the component mounts
  useEffect(() => {
    getAllBoards();
  }, []);

  const selectedBoard =
    boardsData.find((board) => board.boardId === selectedBoardId) ?? null;

  // Handle board selection
  const handleSelectBoard = (boardId) => {
    setSelectedBoardId(boardId);
  };

  return (
    <>
      <header className="app-header">
        <h1>Inspiration Board</h1>
      </header>
      <main className="app-main">
        <Boards
          boards={boardsData}
          selectedBoard={selectedBoard}
          onSelectBoard={handleSelectBoard}
        />
        <Cards
          cards={selectedBoard ? selectedBoard.cards : []}
          selectedBoard={selectedBoard}
        />

        <aside className="forms-container">
          {/* Forms for adding new boards and cards will go here */}
        </aside>
      </main>
    </>
  );
}

export default App;
