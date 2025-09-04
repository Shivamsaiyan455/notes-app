// src/components/NoteForm.jsx
import React, { useState } from "react";

const NoteForm = ({ initialData = { title: "", content: "" }, onSubmit }) => {
  const [note, setNote] = useState(initialData);

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(note);
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h2 className="form-card-title">
          {initialData.title ? "Edit Note" : "Create New Note"}
        </h2>

        <label className="form-label">Title</label>
        <input
          type="text"
          name="title"
          value={note.title}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Content</label>
        <textarea
          name="content"
          value={note.content}
          onChange={handleChange}
          required
          className="form-textarea"
          rows="8"
        />

        <button type="submit" className="btn btn-primary">
          Save
        </button>
      </form>
    </div>
  );
};

export default NoteForm;
