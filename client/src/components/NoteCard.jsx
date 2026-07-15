import "./NoteCard.css";

function NoteCard({ note, onEdit, onDelete }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="note-card">

      <div className="note-card-header">
        <h3>{note.title}</h3>

        <div className="note-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(note)}
          >
            ✏️
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(note._id)}
          >
            🗑️
          </button>
        </div>
      </div>

      <p className="note-content">
        {note.description}
      </p>

      <div className="note-footer">
        <small>
          📅 {formatDate(note.createdAt)}
        </small>
      </div>

    </div>
  );
}

export default NoteCard;