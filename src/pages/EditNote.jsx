// src/pages/EditNote.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ ensure package is installed
import { getNoteById, updateNote } from "../api/notesApi";
import NoteForm from "../components/NoteForm";
import Toast from "../components/Toast";

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const res = await getNoteById(id);
        setNote(res.data);
      } catch (err) {
        setToast({ message: "Failed to fetch note", type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleSubmit = async (updatedNote) => {
    try {
      await updateNote(id, updatedNote);
      setToast({ message: "Note updated successfully!", type: "success" });
      setTimeout(() => navigate("/"), 1500); // delay so toast is visible
    } catch (err) {
      setToast({ message: "Update failed", type: "error" });
    }
  };

  return (
    <div className="container">
      {loading ? (
        <p className="dashboard-message">Loading note...</p>
      ) : note ? (
        <NoteForm initialData={note} onSubmit={handleSubmit} />
      ) : (
        <p className="dashboard-message">Note not found.</p>
      )}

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

export default EditNote;
