import PropTypes from 'prop-types';

const Boards = ({ boards, selectedBoard, onSelectBoard }) => {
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
        <h2 className="section-badge">BOARDS</h2>
        <ol className="boards-box">{boardList}</ol>
      </div>

      <div className="selected-board-container">
        <h2 className="section-badge">SELECTED BOARD</h2>
        {selectedBoard ? (
          <p className="selected-board-details">
            {selectedBoard.title} - {selectedBoard.owner}
          </p>
        ) : (
          <p className="selected-board-details">
            Select a Board from the Board List!
          </p>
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
};

export default Boards;
