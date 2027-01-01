import PropTypes from 'prop-types';
import BoardImageUpload from './BoardImageUpload';

const Boards = ({
  boards,
  selectedBoard,
  onSelectBoard,
  onUpdateBoardImage,
}) => {
  const boardList = boards.map((board) => (
    <li
      key={board.boardId}
      className={`boards-list-item ${selectedBoard?.boardId === board.boardId ? 'selected' : ''}`}
      onClick={() => onSelectBoard(board.boardId)}
    >
      {board.title}
    </li>
  ));

  return (
    <section className="boards-section">
      <div className="boards-container">
        <h2 className="section-badge">Boards</h2>
        <ol className="boards-box">{boardList}</ol>
      </div>

      <div className="selected-board-container">
        <h2 className="section-badge">Selected Board</h2>
        <p className="selected-board-details">
          {selectedBoard
            ? `${selectedBoard.title} — by ${selectedBoard.owner}`
            : 'No board selected yet.'}
        </p>

        {selectedBoard && (
          <BoardImageUpload
            key={selectedBoard.boardId}
            selectedBoard={selectedBoard}
            onImageUploaded={onUpdateBoardImage}
          />
        )}
      </div>
    </section>
  );
};

Boards.propTypes = {
  boards: PropTypes.arrayOf(
    PropTypes.shape({
      boardId: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      owner: PropTypes.string.isRequired,
    }),
  ).isRequired,
  selectedBoard: PropTypes.shape({
    boardId: PropTypes.number,
    title: PropTypes.string,
    owner: PropTypes.string,
  }),
  onSelectBoard: PropTypes.func.isRequired,
  onUpdateBoardImage: PropTypes.func.isRequired,
};

export default Boards;
