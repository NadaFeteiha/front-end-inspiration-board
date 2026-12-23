import PropTypes from 'prop-types';
import CardItem from './CardItem.jsx';

const Cards = ({ cards, selectedBoard }) => {
  const cardList = cards.map((card) => <CardItem key={card.cardId} card={card} />);

  return (
    <section className="cards-section">
      <div className="cards-container">
        <h2 className="section-badge">CARDS</h2>
        {selectedBoard ? (
            <ol className="cards-box">{cardList}</ol>
        ) : (
            <p className="no-board-selected">Select a Board to view its cards!</p>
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
    }),
  ).isRequired,
  selectedBoard: PropTypes.shape({
    boardId: PropTypes.number,
    title: PropTypes.string,
    owner: PropTypes.string,
  }),
};

export default Cards;
