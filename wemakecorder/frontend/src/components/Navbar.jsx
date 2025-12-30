import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../store/slices/userSlice";
import ProfileDropdown from "./ProfileDropdown";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null); // 👈 reference
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector(
    (state) => state.user
  );

  function handleLinkClick() {
    setOpen(false);
    setDropdownOpen(false);
  }

  // ✅ CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const links = [
    { to: "/", label: "Home" },
    { to: "/learning", label: "Learning" },
    { to: "/interview-practice", label: "Interview Practice" },
    ...(isAuthenticated
      ? [{ to: "/my-meetings", label: "My Meetings" }]
      : []),
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
          <img src="/images/CompanyLogo.jpg" alt="Company Logo" />
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={`navbar-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="navbar-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </Link>
          ))}

          {/* AUTH AREA */}
          {isAuthenticated ? (
            <div className="navbar-user" ref={dropdownRef}>
              {/* USER ICON */}
              <button
                className="user-icon"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="User menu"
              >
                👤
              </button>

              {/* DROPDOWN */}
              {dropdownOpen && (
                <ProfileDropdown
                  user={user}
                  onClose={() => setDropdownOpen(false)}
                  onLogout={() => dispatch(clearUser())}
                />
              )}
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="btn-outline">
                Login/register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
