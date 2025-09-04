// src/pages/CreateNote.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ensure react-router-dom is installed
import { createNote } from "../api/notesApi";
import NoteForm from "../components/NoteForm";
import Toast from "../components/Toast";

const CreateNote = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (note) => {
    try {
      setLoading(true);
      await createNote(note);
      setToast({ message: "Note created successfully!", type: "success" });
      setTimeout(() => navigate("/"), 1500); // delay so toast is visible
    } catch (err) {
      console.error("Error creating note:", err);
      setToast({ message: "Note creation failed.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <NoteForm onSubmit={handleSubmit} />
      {loading && <p className="dashboard-message">Saving note...</p>}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default CreateNote;
