import PropTypes from 'prop-types';

const CardItem = ({ card }) => {
  return (
    <li className="cards-list-item">
      <p className="card-message">{card.message}</p>
      <p className="card-likes">Likes: {card.likesCount}</p>
    </li>
  );
};

CardItem.propTypes = {
  card: PropTypes.shape({
    cardId: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    likesCount: PropTypes.number.isRequired,
  }).isRequired,
};

export default CardItem;
