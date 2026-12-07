import { useState, useContext } from "react";
import styles from "./Header.module.css";
import logo from "../images/logo.png";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const response = await fetch(
        "https://blog-server-53c7.onrender.com/logout",
        {
          method: "POST",
          credentials: "include",
        },
      );

      if (response.ok) {
        setUser(null);
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  return (
    <header className={styles.header}>
      <Link to="/posts">
        <img src={logo} className={styles.logo} alt="Logo" />
      </Link>

      <button
        className={styles.menuButton}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        ☰
      </button>

      <nav className={`${styles.nav} ${menuOpen ? styles.open : ""}`}>
        {user ? (
          <>
            <Link to="/post">Posts</Link>
            <Link to="/create">Create</Link>
            <button className={styles.logout} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
