import PropTypes from 'prop-types';

const CardItem = ({ card }) => {
  return (
    <li key={card.cardId} className="cards-list-item">
      <p className="card-message">{card.message}</p>
      <p className="card-likes">Likes: {card.likes_count}</p>
    </li>
  );
};

CardItem.propTypes = {
  card: PropTypes.shape({
    cardId: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    likes_count: PropTypes.number.isRequired,
  }).isRequired,
};

export default CardItem;
