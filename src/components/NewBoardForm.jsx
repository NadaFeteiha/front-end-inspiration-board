import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import ControlledInput from './ControlledInput.jsx';

const kDefaultFormState = { title: '', email: '' };
const MAX_INPUT_LENGTH = 40;

const NewBoardForm = ({ onNewBoard }) => {
  const localId = useId();
  const [formData, setFormData] = useState(kDefaultFormState);
  const [isVisible, setIsVisible] = useState(true);

  const handleChange = (e) => {
    const value = e.target.value;
    const name = e.target.name;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNewBoard({ title: formData.title, email: formData.email });
    setFormData(kDefaultFormState);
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
            value={formData.title}
            onChange={handleChange}
            maxLength={MAX_INPUT_LENGTH}
          />

          <label htmlFor={`email-${localId}`}>Owner's Email:</label>
          <ControlledInput
            id={`email-${localId}`}
            name="email"
            value={formData.email}
            onChange={handleChange}
            maxLength={MAX_INPUT_LENGTH}
          />

          <p>
            Preview: {formData.title} - {formData.email}
          </p>

          <div>
            <input
              className="new-board-submit-button"
              type="submit"
              value="submit"
              disabled={
                formData.title.length === 0 ||
                formData.email.length === 0 ||
                formData.title.length > MAX_INPUT_LENGTH ||
                formData.email.length > MAX_INPUT_LENGTH
              }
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
