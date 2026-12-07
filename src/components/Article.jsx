import { useState, useEffect, useContext } from "react";
import styles from "./Article.module.css";
import { useParams } from "react-router";
import { AuthContext } from "../context/AuthContext";

function Article() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentError, setCommentError] = useState(null);
  const [commentLoading, setCommentLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, setUser } = useContext(AuthContext);
  const [comment, setComment] = useState("");
  const [commentList, setCommentList] = useState([]);

  useEffect(() => {
    async function fetchArticle() {
      try {
        const response = await fetch(
          `https://blog-server-53c7.onrender.com/post/${id}`,
          {
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch article");
        }

        const data = await response.json();
        //console.log(data.post);
        setArticle(data.post);
        //console.log(article);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    async function fetchComments() {
      try {
        const response = await fetch(
          `https://blog-server-53c7.onrender.com/${id}/comments`,
          {
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch comments");
        }

        const data = await response.json();
        //console.log(data.post);
        setCommentList(data.comments);
        //console.log(article);
      } catch (error) {
        setCommentError(error.message);
      } finally {
        setCommentLoading(false);
      }
    }

    fetchArticle();
    fetchComments();
  }, [id]);

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  function handleChange(e) {
    setComment(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        `https://blog-server-53c7.onrender.com/${id}/comment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            comment: comment,
          }),
        },
      );

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        setError(data.message || "Encountered an Error");
      }

      setCommentList((prev) => [...prev, data.post]);
      setComment("");
      //console.log("Login successful", data);
    } catch (error) {
      console.log("Error error error");
      console.log(error);
    }
  }

  return (
    <div>
      {!article ? (
        <p>No such article available.</p>
      ) : (
        <div key={article.id} className={styles["article-container"]}>
          <h3 className={styles["article-title"]}>{article.title}</h3>
          <p className={styles["article-author"]}>
            By {article.owner.username}
          </p>
          <p className={styles["article-body"]}>{article.body}</p>
          <h3 className={styles["commentList-container"]}>Comments</h3>
          {user ? (
            <div className={styles["comment-container"]}>
              <div className={styles["add-comment-container"]}>
                <p>Add comment:</p>{" "}
                <div className={styles["post-container"]}>
                  <textarea
                    rows={5}
                    type="text"
                    id="body"
                    name="body"
                    value={comment}
                    onChange={handleChange}
                    required
                  />{" "}
                  <button onClick={handleSubmit}>Post</button>
                </div>
              </div>
            </div>
          ) : (
            " "
          )}
          {commentList.length === 0 ? (
            <p className={styles["commentList-container"]}>
              No comments posted.
            </p>
          ) : (
            commentList.map((comment) => (
              <div key={comment.id} className={styles["commentList-container"]}>
                <p className={styles["comment-body"]}>
                  {comment.comment} - {comment.owner.username}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Article;
