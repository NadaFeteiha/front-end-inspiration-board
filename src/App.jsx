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

// Fetch cards for a specific board
const getCardsByBoardAPI = async (boardId) => {
  try {
    const response = await axios.get(`${VITE_APP_BACKEND_URL}/boards/${boardId}/cards`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching cards for board ${boardId}:`, error);
    return [];
  }
};

// Define transformation schemas for each model type
const schemas = {
  board: {
    boardId: { from: 'board_id', default: null },
    title: { from: 'title', default: 'Untitled Board' },
    owner: { from: 'owner', default: 'Unknown Owner' },
    cards: { from: 'cards', default: [] },
  },
  user: {
    userId: { from: 'user_id', default: null },
    name: { from: 'name', default: 'Unknown User' },
    email: { from: 'email', default: '' },
  },
  card: {
    cardId: { from: 'card_id', default: null },
    title: { from: 'title', default: 'Untitled Card' },
    description: { from: 'description', default: '' },
    boardId: { from: 'board_id', default: null },
  },
};

// Convert API data to frontend format
const convertFromAPI = (apiData, modelType = 'board') => {
  const schema = schemas[modelType];
  const result = {};
  
  for (const [key, config] of Object.entries(schema)) {
    const { from, default: defaultValue, transform } = config;
    let value = apiData[from] ?? defaultValue;
    result[key] = transform ? transform(value) : value;
  }
  
  return result;
};

function App() {
  const [boardsData, setBoardsData] = useState([]);
  const [cardsData, setCardsData] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  // Fetch all boards on mount
  useEffect(() => {
    const getAllBoards = async () => {
      const boards = await getAllBoardsAPI();
      const convertedBoards = boards.map((b) => convertFromAPI(b, 'board'));
      setBoardsData(convertedBoards);
    };
    getAllBoards();
  }, []);

  // Fetch cards when selected board changes
  useEffect(() => {
    if (selectedBoardId) {
      const fetchCards = async () => {
        const cards = await getCardsByBoardAPI(selectedBoardId);
        const convertedCards = cards.map((c) => convertFromAPI(c, 'card'));
        setCardsData(convertedCards);
      };
      fetchCards();
    } else {
      setCardsData([]);
    }
  }, [selectedBoardId]);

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
          cards={cardsData}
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
