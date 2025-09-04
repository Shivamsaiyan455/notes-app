import React, { useEffect } from "react";

const Toast = ({ message, onClose, type = "success" }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  // Determine the background color class based on the type
  const typeClass = type === "success" ? "toast-success" : "toast-error";

  return (
    <div className={`toast ${typeClass}`}>
      <p>{message}</p>
      <button onClick={onClose} className="toast-close-btn">
        &times;
      </button>
    </div>
  );
};

export default Toast;