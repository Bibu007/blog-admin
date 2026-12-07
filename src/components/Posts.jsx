import { useState, useEffect } from "react";
import styles from "./Posts.module.css";
import { Link } from "react-router";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(
          "https://blog-server-53c7.onrender.com/admin/posts",
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        console.log(data.posts);
        setPosts(data.posts);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  async function handlePublish(id) {
    try {
      const response = await fetch(
        `https://blog-server-53c7.onrender.com/${id}/publish`,
        {
          method: "PATCH",
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setPosts((prevPosts) =>
        prevPosts.map((post) => (post.id === data.post.id ? data.post : post)),
      );
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1 className={styles["main-heading"]}>Posts</h1>

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className={styles["post-container"]}>
            <div className={styles["post-info-container"]}>
              <h3 className={styles["post-title"]}>{post.title}</h3>
              <p className={styles["post-summary"]}>{post.summary}</p>
              <Link className={styles["read-more"]} to={`/posts/${post.id}`}>
                Read more
              </Link>
            </div>
            <div className={styles["pub-btn-container"]}>
              <button onClick={() => handlePublish(post.id)}>
                {post.isPublished ? "Unpublish" : "Publish"}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Posts;
