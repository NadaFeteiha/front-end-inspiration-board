import { useState, useEffect } from 'react';
import axios from 'axios';
import Boards from './components/Boards.jsx';
import './App.css';
import NewBoardForm from './components/NewBoardForm.jsx';
import NewCardForm from './components/NewCardForm.jsx';

// Backend URL from environment variables
const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

const DEFAULT_USER_EMAIL = 'ada@example.com';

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
    cards: apiBoard.cards ? apiBoard.cards.map(convertCardFromAPI) : [],
  };
  delete newBoard.board_id;
  return newBoard;
};

// Convert API card data to the desired frontend format
const convertCardFromAPI = (apiCard) => {
  const newCard = {
    ...apiCard,
    message: apiCard.message ? apiCard.message : '',
    cardId: apiCard.card_id ? apiCard.card_id : null,
    likesCount: apiCard.likes_count ? apiCard.likes_count : 0,
  };
  delete newCard.card_id;
  delete newCard.likes_count;
  return newCard;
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

// Create a new card via the backend API
const createCardAPI = async (message, boardId, email) => {
  try {
    const response = await axios.post(
      `${VITE_APP_BACKEND_URL}/boards/${boardId}/cards`,
      { message },
      { headers: { 'X-User-Email': email } },
    );
    return convertCardFromAPI(response.data);
  } catch (error) {
    console.error('Error creating card:', error);
    return null;
  }
};

function App() {
  // State to hold the list of boards and the selected board
  const [boardsData, setBoardsData] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  // State to hold the email of the current user
  const [userEmail, setUserEmail] = useState(DEFAULT_USER_EMAIL);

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
    const newBoard = await createBoardAPI(boardData.title, userEmail);
    if (newBoard) {
      setBoardsData((prevBoards) => [...prevBoards, newBoard]);
    }
  };

  // Handle creating a new card
  const handleNewCard = async (message) => {
    const newCard = await createCardAPI(message, selectedBoardId, userEmail);
    if (newCard) {
      setBoardsData((prevBoards) =>
        prevBoards.map((board) =>
          board.boardId === selectedBoardId
            ? { ...board, cards: [...board.cards, newCard] }
            : board,
        ),
      );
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
          {selectedBoard && <NewCardForm onNewCard={handleNewCard} />}
        </aside>
      </main>
    </>
  );
}

export default App;
