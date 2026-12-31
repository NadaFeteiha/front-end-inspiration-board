import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import ControlledInput from '../../components/ControlledInput.jsx';

const kDefaultMessage = '';
const MAX_INPUT_LENGTH = 40;

const NewCardForm = ({ onNewCard }) => {
  const localId = useId();
  const [message, setMessage] = useState(kDefaultMessage);

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  const isInvalid = message.trim().length === 0 || message.length > MAX_INPUT_LENGTH;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isInvalid) return;
    const created = await onNewCard(message.trim());
    if (created) setMessage(kDefaultMessage);
  };

  return (
    <div className="forms-container">
      <h2 className="section-badge">New Card</h2>
      <form className="new-card-form" onSubmit={handleSubmit}>
        <label htmlFor={`message-${localId}`}>Message:</label>
        <ControlledInput
          id={`message-${localId}`}
          name="message"
          value={message}
          onChange={handleChange}
          maxLength={MAX_INPUT_LENGTH}
        />

        <p>Preview: {message}</p>

        <div>
          <input
            className="new-card-submit-button"
            type="submit"
            value="Add Card"
            disabled={isInvalid}
          />
        </div>
      </form>
    </div>
  );
};

NewCardForm.propTypes = {
  onNewCard: PropTypes.func.isRequired,
};

export default NewCardForm;
