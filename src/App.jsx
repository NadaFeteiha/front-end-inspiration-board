import { useState } from 'react';
import './App.css';
import Boards from './features/boards/Boards.jsx';
import NewBoardForm from './features/boards/NewBoardForm.jsx';
import useBoards from './features/boards/useBoards.js';
import Cards from './features/cards/Cards.jsx';
import NewCardForm from './features/cards/NewCardForm.jsx';
import useCards from './features/cards/useCards.js';

const DEFAULT_USER_EMAIL = 'ada@example.com';

function App() {
  const [userEmail] = useState(DEFAULT_USER_EMAIL);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  const { boards, addBoard } = useBoards(userEmail);
  const { cards, addCard, likeCard, unlikeCard, removeCard } = useCards(
    selectedBoardId,
    userEmail,
  );
  const isLoggedIn = Boolean(userEmail);

  const selectedBoard = boards.find((board) => board.boardId === selectedBoardId) ?? null;

  return (
    <>
      <header className="app-header">
        <h1>Inspiration Board</h1>
      </header>
      <main className="app-main">
        <Boards
          boards={boards}
          selectedBoard={selectedBoard}
          onSelectBoard={setSelectedBoardId}
        />
        <Cards
          cards={cards}
          selectedBoard={selectedBoard}
          isLoggedIn={isLoggedIn}
          onLikeCard={likeCard}
          onUnlikeCard={unlikeCard}
          onDeleteCard={removeCard}
        />

        <aside className="forms-section">
          <NewBoardForm onNewBoard={addBoard} />
          {selectedBoard && <NewCardForm onNewCard={addCard} />}
        </aside>
      </main>
    </>
  );
}

export default App;
