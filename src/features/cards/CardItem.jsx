import { useState } from 'react';
import PropTypes from 'prop-types';

const CardItem = ({ card, isLoggedIn, onLikeCard, onUnlikeCard, onDeleteCard }) => {
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');

  const runAction = async (action, errorMessage) => {
    setIsBusy(true);
    setError('');
    const ok = await action(card.cardId);
    if (!ok) setError(errorMessage);
    setIsBusy(false);
  };

  const handleToggleLike = () =>
    card.likedByMe
      ? runAction(onUnlikeCard, 'Could not remove your +1.')
      : runAction(onLikeCard, 'Could not +1 this card.');

  const handleDelete = () =>
    runAction(onDeleteCard, 'Could not delete this card.');

  return (
    <li className={`cards-list-item ${card.likedByMe ? 'liked' : ''}`}>
      <p className="card-message">{card.message}</p>
      {card.author && <p className="card-author">— {card.author}</p>}
      <div className="card-actions">
        <p className="card-likes">{card.likesCount} 💗</p>
        {isLoggedIn && (
          <>
            <button
              type="button"
              className="card-like-button"
              onClick={handleToggleLike}
              disabled={isBusy}
              aria-pressed={card.likedByMe}
            >
              +1
            </button>
            {card.canDelete && (
              <button
                type="button"
                className="card-delete-button"
                onClick={handleDelete}
                disabled={isBusy}
              >
                Delete
              </button>
            )}
          </>
        )}
      </div>
      {error && <p className="card-error">{error}</p>}
    </li>
  );
};

CardItem.propTypes = {
  card: PropTypes.shape({
    cardId: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    likesCount: PropTypes.number.isRequired,
    likedByMe: PropTypes.bool.isRequired,
    author: PropTypes.string,
    canDelete: PropTypes.bool,
  }).isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
  onLikeCard: PropTypes.func.isRequired,
  onUnlikeCard: PropTypes.func.isRequired,
  onDeleteCard: PropTypes.func.isRequired,
};

export default CardItem;
