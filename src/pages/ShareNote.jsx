// src/pages/ShareNote.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // ✅ ensure react-router-dom is installed
import { getNoteByShareLink } from "../api/notesApi";
import Toast from "../components/Toast";

const ShareNote = () => {
  const { shareLink } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const res = await getNoteByShareLink(shareLink);
        setNote(res.data);
      } catch (err) {
        setToast({ message: "Failed to fetch shared note", type: "error" });
      } finally {
        setLoading(false);
      }
    };

    if (shareLink) fetchNote();
  }, [shareLink]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => setToast({ message: "Link copied!", type: "success" }))
      .catch(() => setToast({ message: "Failed to copy link", type: "error" }));
  };

  return (
    <div className="container">
      {loading ? (
        <p className="dashboard-message">Loading shared note...</p>
      ) : note ? (
        <div className="note-view-card">
          <h1 className="note-title">{note.title}</h1>
          <p className="note-content">{note.content}</p>
          <button className="btn btn-secondary" onClick={handleCopy}>
            Copy Link
          </button>
        </div>
      ) : (
        <p className="dashboard-message">Note not found or link is invalid.</p>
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

export default ShareNote;
