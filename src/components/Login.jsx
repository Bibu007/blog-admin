import { useState } from "react";
import styles from "./Login.module.css";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { useNavigate } from "react-router";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const { setUser } = useContext(AuthContext);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://blog-server-53c7.onrender.com/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
      }

      console.log(data);

      if (data.user) {
        setUser(data.user);
        navigate("/create");
      }

      //console.log("Login successful", data);
    } catch (error) {
      console.log("Error error error");
      console.log(error);
    }
  }

  return (
    <div className={styles["main-container"]}>
      <div className={styles["form-container"]}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles["form-item"]}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles["form-item"]}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles["form-item"]}>
            <button>Submit</button>
          </div>
          <div className={styles["message-container"]}>
            {error && <p className={styles.error}>{error}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
export default Login;
