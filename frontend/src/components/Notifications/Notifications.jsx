import "./Notifications.css";

function Notification({ notification, onClose }) {
  if (!notification) return null;

  return (
    <div
      className={`notification ${
        notification.type || "success"
      }`}
    >
      <div className="notification-icon">
        {notification.type === "error" ? "✕" : "✓"}
      </div>

      <div className="notification-content">
        <strong>{notification.title}</strong>
        <p>{notification.message}</p>
      </div>

      <button
        className="notification-close"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

export default Notification;