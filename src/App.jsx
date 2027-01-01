import { useEffect, useState } from 'react';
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
  const [pageBackgroundImage, setPageBackgroundImage] = useState('');

  const { boards, addBoard, updateBoardImage } = useBoards(userEmail);
  const { cards, addCard, likeCard, unlikeCard, removeCard } = useCards(
    selectedBoardId,
    userEmail,
  );
  const isLoggedIn = Boolean(userEmail);

  const selectedBoard =
    boards.find((board) => board.boardId === selectedBoardId) ?? null;

  const handleBoardSelect = (boardId) => {
    const board = boards.find((item) => item.boardId === boardId);
    if (!board?.imageUrl) setPageBackgroundImage('');
    setSelectedBoardId(boardId);
  };

  useEffect(() => {
    const imageUrl = selectedBoard?.imageUrl;
    if (!imageUrl) return;

    let isCurrentImage = true;
    const image = new Image();
    image.onload = () => {
      if (isCurrentImage) setPageBackgroundImage(imageUrl);
    };
    image.onerror = () => {
      if (isCurrentImage) {
        console.error('Failed to load board background image:', imageUrl);
        setPageBackgroundImage('');
      }
    };
    image.src = imageUrl;

    return () => {
      isCurrentImage = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [selectedBoard]);

  const pageStyle =
    selectedBoard?.imageUrl && pageBackgroundImage
      ? { backgroundImage: `url(${JSON.stringify(pageBackgroundImage)})` }
      : undefined;

  return (
    <div className="app-shell" style={pageStyle}>
      <header className="app-header">
        <h1>Inspiration Board</h1>
      </header>
      <main className="app-main">
        <Boards
          boards={boards}
          selectedBoard={selectedBoard}
          onSelectBoard={handleBoardSelect}
          onUpdateBoardImage={updateBoardImage}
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
    </div>
  );
}

export default App;
