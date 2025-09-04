// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // ✅ correct import
import { getAllNotes, deleteNote } from "../api/notesApi";
import NoteCard from "../components/NoteCard";
import Toast from "../components/Toast";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await getAllNotes();
      setNotes(res.data || []);
    } catch (err) {
      console.error("Error fetching notes:", err);
      setToast({ message: "Failed to fetch notes", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setToast({ message: "Note deleted successfully", type: "success" });
      fetchNotes();
    } catch (err) {
      console.error("Delete error:", err);
      setToast({ message: "Delete failed", type: "error" });
    }
  };

  const handleShare = (note) => {
    if (!note.shareLink) {
      setToast({ message: "This note has no share link", type: "error" });
      return;
    }
    const url = `${window.location.origin}/share/${note.shareLink}`;
    navigator.clipboard.writeText(url);
    setToast({ message: "Share link copied!", type: "success" });
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Notes</h1>
        <Link to="/create" className="btn btn-primary">
          Create Note
        </Link>
      </div>

      {loading ? (
        <p className="dashboard-message">Loading notes...</p>
      ) : notes.length === 0 ? (
        <p className="dashboard-message">No notes available. Create one!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onShare={handleShare}
            />
          ))}
        </div>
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

export default Dashboard;
