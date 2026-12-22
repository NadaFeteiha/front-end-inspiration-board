import PropTypes from 'prop-types';

const ControlledInput = ({ id, name, value, onChange, maxLength }) => (
  <input
    type="text"
    id={id}
    name={name}
    value={value}
    onChange={onChange}
    className={
      value.length === 0 || value.length > maxLength ? 'input-too-long' : ''
    }
  />
);

ControlledInput.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  maxLength: PropTypes.number.isRequired,
};

export default ControlledInput;
