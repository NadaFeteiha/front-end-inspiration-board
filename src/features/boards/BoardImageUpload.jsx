import PropTypes from 'prop-types';
import { useRef, useState } from 'react';

const getUploadErrorMessage = (err) => {
  const responseData = err.response?.data;
  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData;
  }

  const message =
    responseData?.message ?? responseData?.error ?? responseData?.detail;
  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  if (err.response?.status) {
    return [err.response.status, err.response.statusText]
      .filter(Boolean)
      .join(' ');
  }

  return 'Upload failed. Please try again.';
};

const BoardImageUpload = ({ selectedBoard, onImageUploaded }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    setError('');
    const file = event.target.files?.[0] || null;
    setFile(file);
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setError('');

    onImageUploaded(selectedBoard.boardId, formData)
      .then(() => {
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      })
      .catch((err) => {
        setError(getUploadErrorMessage(err));
      })
      .finally(() => setUploading(false));
  };

  return (
    <form className="board-image-upload" onSubmit={handleUpload}>
      <div className="file-input-container">
        <div>
          <label htmlFor={`board-bg-${selectedBoard.boardId}`}>
            Choose a background image for this board:
          </label>
          <input
            id={`board-bg-${selectedBoard.boardId}`}
            type="file"
            accept="image/png, image/jpg, image/jpeg, image/webp, image/gif"
            onChange={handleFileChange}
            disabled={uploading}
            ref={fileInputRef}
          />
        </div>
        <div>
          <button
            className="image-upload-button"
            type="submit"
            disabled={!file || uploading}
          >
            Upload Board Image
          </button>
        </div>
      </div>
      {error && <p className="status-message error">{error}</p>}
    </form>
  );
};

BoardImageUpload.propTypes = {
  selectedBoard: PropTypes.shape({
    boardId: PropTypes.number.isRequired,
  }).isRequired,
  onImageUploaded: PropTypes.func.isRequired,
};

export default BoardImageUpload;
