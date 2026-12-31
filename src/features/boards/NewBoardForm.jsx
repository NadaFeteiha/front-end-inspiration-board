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

  const isInvalid = title.trim().length === 0 || title.length > MAX_INPUT_LENGTH;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isInvalid) return;
    const created = await onNewBoard(title.trim());
    if (created) setTitle(kDefaultTitle);
  };

  const handleToggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div className="forms-container">
      <h2 className="section-badge">New Board</h2>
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
              value="Create Board"
              disabled={isInvalid}
            />
          </div>
        </form>
      ) : (
        ''
      )}

      <span onClick={handleToggleVisibility} className="toggle-visibility">
        {isVisible ? 'Hide form' : 'Show New Board form'}
      </span>
    </div>
  );
};

NewBoardForm.propTypes = {
  onNewBoard: PropTypes.func.isRequired,
};

export default NewBoardForm;
