// src/components/NoteCard.jsx
import React from "react";
import { Link } from "react-router-dom"; // ✅ ensure package is installed

const NoteCard = ({ note, onDelete, onShare }) => (
  <div className="note-card">
    <h3>{note.title}</h3>
    <p>{note.content}</p>
    <div className="note-actions">
      <Link to={`/edit/${note.id}`} className="btn btn-secondary">
        Edit
      </Link>
      <button onClick={() => onShare(note)} className="btn btn-primary">
        Share
      </button>
      <button onClick={() => onDelete(note.id)} className="btn btn-error">
        Delete
      </button>
    </div>
  </div>
);

export default NoteCard;
