import { useState } from "react";
import styles from "./Login.module.css";
import { useNavigate } from "react-router";

function Create() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    //const navigate = useNavigate();

    try {
      const response = await fetch(
        "https://blog-server-53c7.onrender.com/post",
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
        setError(data.message || "Encountered an Error");
      }

      if (response.ok) {
        //navigate("/post");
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
        <h2>Create Post</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles["form-item"]}>
            <label htmlFor="username">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles["form-item"]}>
            <label htmlFor="password">Summary</label>
            <input
              type="text"
              id="summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles["form-item"]}>
            <label htmlFor="password">Body</label>
            <textarea
              rows={10}
              type="text"
              id="body"
              name="body"
              value={formData.body}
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
export default Create;
