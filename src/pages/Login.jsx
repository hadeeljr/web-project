import "../styles/Authentication.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/useAuth";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const user = await login(username, password);

      console.log("Login successful!", user);
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  return (
    <main className="login-page">
      <Navbar />
      <video
        id="myVideo"
        className="login-background"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/images/login-back.mp4" type="video/mp4" />
      </video>

      <section className="login-container">
        <h1 className="login-title">PIXEL REALM</h1>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username"></label>
            <div className="input-with-icon">
              <img
                src="/images/profile-avatar.png"
                alt=""
                className="input-icon"
              />
              <input
                type="text"
                id="username"
                name="username"
                placeholder="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password" className="input-icon"></label>
            <div className="input-with-icon">
              <img src="/images/lock2.png" alt="" className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <img
                  src={showPassword ? "/images/eye.png" : "/images/visible.png"}
                  alt=""
                />
              </button>
            </div>
          </div>

          {error && <p className="no-results">{error}</p>}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>

        <p className="register-prompt">
          DON'T HAVE AN ACCOUNT? <a href="/register"> REGISTER</a>{" "}
        </p>
        <a href="/" className="back-link">
          BACK TO MAIN MENU
        </a>
      </section>
    </main>
  );
}

export default Login;
