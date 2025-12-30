import { Link } from "react-router-dom";

export default function ProfileDropdown({ user, onClose, onLogout }) {
  return (
    <div className="profile-dropdown">
      <div className="profile-header">
        <strong>{user?.fullName}</strong>
        <small>{user?.email}</small>
      </div>

      <Link to="/my-courses" onClick={onClose}>
        My Courses
      </Link>

      <Link to="/profile" onClick={onClose}>
        Profile
      </Link>

      <button
        className="logout-btn"
        onClick={() => {
          onLogout();
          onClose();
        }}
      >
        Logout
      </button>
    </div>
  );
}
