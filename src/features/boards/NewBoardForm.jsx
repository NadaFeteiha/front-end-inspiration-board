import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import ControlledInput from '../../components/ControlledInput.jsx';

const kDefaultTitle = '';
const MAX_INPUT_LENGTH = 40;

const NewBoardForm = ({ onNewBoard }) => {
  const localId = useId();
  const [title, setTitle] = useState(kDefaultTitle);
  const [isVisible, setIsVisible] = useState(true);

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNewBoard(title);
    setTitle(kDefaultTitle);
  };

  const handleToggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div className="forms-container">
      <h2 className="section-badge">CREATE A NEW BOARD</h2>
      {isVisible ? (
        <form className="new-board-form" onSubmit={handleSubmit}>
          <label htmlFor={`title-${localId}`}>Title:</label>
          <ControlledInput
            id={`title-${localId}`}
            name="title"
            value={title}
            onChange={handleChange}
            maxLength={MAX_INPUT_LENGTH}
          />

          <p>Preview: {title}</p>

          <div>
            <input
              className="new-board-submit-button"
              type="submit"
              value="submit"
              disabled={title.length === 0 || title.length > MAX_INPUT_LENGTH}
            />
          </div>
        </form>
      ) : (
        ''
      )}

      <span onClick={handleToggleVisibility} className="toggle-visibility">
        {isVisible ? 'Hide New Board Form' : 'Show New Board Form'}
      </span>
    </div>
  );
};

NewBoardForm.propTypes = {
  onNewBoard: PropTypes.func.isRequired,
};

export default NewBoardForm;
