import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import CardItem from './CardItem.jsx';
import { SORT_OPTIONS, sortCards } from './sortCards.js';

const Cards = ({ cards, selectedBoard, isLoggedIn, onLikeCard, onUnlikeCard, onDeleteCard }) => {
  const sortId = useId();
  const [sortBy, setSortBy] = useState('id');

  const cardList = sortCards(cards, sortBy).map((card) => (
    <CardItem
      key={card.cardId}
      card={card}
      isLoggedIn={isLoggedIn}
      onLikeCard={onLikeCard}
      onUnlikeCard={onUnlikeCard}
      onDeleteCard={onDeleteCard}
    />
  ));

  return (
    <section className="cards-section">
      <div className="cards-container">
        <h2 className="section-badge">
          {selectedBoard ? `Cards for ${selectedBoard.title}` : 'Cards'}
        </h2>
        {selectedBoard ? (
          <>
            <div className="cards-sort">
              <label htmlFor={sortId}>Sort by:</label>
              <select id={sortId} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <ol className="cards-box">{cardList}</ol>
          </>
        ) : (
          <p className="no-board-selected">Pick a board to see its cards ✨</p>
        )}
      </div>
    </section>
  );
};

Cards.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      cardId: PropTypes.number.isRequired,
      message: PropTypes.string.isRequired,
      likesCount: PropTypes.number.isRequired,
      likedByMe: PropTypes.bool.isRequired,
    }),
  ).isRequired,
  selectedBoard: PropTypes.shape({
    boardId: PropTypes.number,
    title: PropTypes.string,
    owner: PropTypes.string,
  }),
  isLoggedIn: PropTypes.bool.isRequired,
  onLikeCard: PropTypes.func.isRequired,
  onUnlikeCard: PropTypes.func.isRequired,
  onDeleteCard: PropTypes.func.isRequired,
};

export default Cards;
