import { useState, useEffect } from 'react';
import Boards from './components/Boards.jsx';
import './App.css';
import Cards from './components/Cards.jsx';
import NewBoardForm from './components/NewBoardForm.jsx';
import NewCardForm from './components/NewCardForm.jsx';
import { APIClient, convertFromAPI, endpoints } from './api/index.js';

const DEFAULT_USER_EMAIL = 'ada@example.com';

// Fetch all boards from the backend API
const getAllBoardsAPI = async () => APIClient.get(endpoints.boards);

// Fetch cards for a specific board
const getCardsByBoardAPI = async (boardId) => APIClient.get(endpoints.boardCards(boardId), { boardId });

// Create a new board via the backend API
const createBoardAPI = async (title, email) => {
  const response = await APIClient.post(endpoints.boards, { title }, {}, { headers: { 'X-User-Email': email } });
  return response ? convertFromAPI(response, 'board') : null;
};

// Create a new card via the backend API
const createCardAPI = async (message, boardId, email) => {
  const response = await APIClient.post(
    endpoints.boardCards(boardId),
    { message },
    { boardId },
    { headers: { 'X-User-Email': email } }
  );
  return response ? convertFromAPI(response, 'card') : null;
};

function App() {
  const [boardsData, setBoardsData] = useState([]);
  const [cardsData, setCardsData] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);
  const [userEmail, setUserEmail] = useState(DEFAULT_USER_EMAIL);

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

  // Handle creating a new board
  const handleNewBoard = async (title) => {
    const newBoard = await createBoardAPI(title, userEmail);
    if (newBoard) {
      setBoardsData((prevBoards) => [...prevBoards, newBoard]);
    }
  };

  // Handle creating a new card
  const handleNewCard = async (message) => {
    const newCard = await createCardAPI(message, selectedBoardId, userEmail);
    // if (newCard) {
    //   setBoardsData((prevBoards) =>
    //     prevBoards.map((board) =>
    //       board.boardId === selectedBoardId
    //         ? { ...board, cards: [...board.cards, newCard] }
    //         : board,
    //     ),
    //   );
    // }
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
