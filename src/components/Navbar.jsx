import { useAuth } from "../context/useAuth";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <nav className="floating-navbar">
      <Link to="/home" className={`nav-circle ${location.pathname === "/home" ? "active" : ""}`} title="Home">
        <img src="/images/home.png" alt="Home" />
      </Link>

      <Link to="/about" className={`nav-circle ${location.pathname === "/about" ? "active" : ""}`} title="About">
        <span>?</span>
      </Link>

      {user ? (
        <Link to="/home" className="nav-circle" title="My Library">
          <img src="/images/home.png" alt="My Library" />
        </Link>
      ) : (
        <>
          <Link to="/login" className={`nav-circle ${location.pathname === "/login" ? "active" : ""}`} title="Login">
            <img src="/images/login.png" alt="Login" />
          </Link>

          <Link to="/register" className={`nav-circle ${location.pathname === "/register" ? "active" : ""}`} title="Register">
            <img src="/images/register.png" alt="Register" />
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;