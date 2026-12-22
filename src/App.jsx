import { useState, useEffect } from 'react';
import axios from 'axios';
import Boards from './components/Boards.jsx';
import './App.css';
import NewBoardForm from './components/NewBoardForm.jsx';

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
const convertBoardFromAPI = (apiBoard) => {
  const newBoard = {
    ...apiBoard,
    title: apiBoard.title ? apiBoard.title : 'Untitled Board',
    owner: apiBoard.owner ? apiBoard.owner : 'Unknown Owner',
    boardId: apiBoard.board_id ? apiBoard.board_id : null,
  };
  delete newBoard.board_id;
  return newBoard;
};

// Create a new board via the backend API
const createBoardAPI = async (title, email) => {
  try {
    const response = await axios.post(
      `${VITE_APP_BACKEND_URL}/boards`,
      { title },
      { headers: { 'X-User-Email': email } },
    );
    return convertBoardFromAPI(response.data);
  } catch (error) {
    console.error('Error creating board:', error);
    return null;
  }
};

function App() {
  // State to hold the list of boards and the selected board
  const [boardsData, setBoardsData] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  const getAllBoards = async () => {
    const boards = await getAllBoardsAPI();
    const convertedBoards = boards.map(convertBoardFromAPI);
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

  // Handle creating a new board
  const handleNewBoard = async (boardData) => {
    const newBoard = await createBoardAPI(boardData.title, boardData.email);
    if (newBoard) {
      setBoardsData((prevBoards) => [...prevBoards, newBoard]);
    }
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

        <aside className="forms-section">
          {/* Forms for adding new boards and cards will go here */}
          <NewBoardForm onNewBoard={handleNewBoard} />
        </aside>
      </main>
    </>
  );
}

export default App;
