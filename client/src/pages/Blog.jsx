import { useEffect, useState } from "react";
import "./Blog.css";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await fetch("/api/posts");
        const data = await res.json();
        setPosts(data.items || []);
      } catch (err) {
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <div className="blog">
      <div className="blog-header">
        <h1 className="blog-title">Blog</h1>
        <p className="blog-subtitle">Latest posts</p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="blog-error">{error}</p>}

      {!loading && !error && (
        <div className="blog-grid">
          {posts.map((post) => {
            const dateText = post.createdAt
              ? new Date(post.createdAt).toLocaleDateString()
              : "";

            const imageUrl = post.postImage
              ? `/images/${post.postImage}`
              : "/images/default.jpg";

            return (
              <article key={post._id} className="post-card">
                <div className="post-image">
                  {imageUrl ? (
                    <img src={imageUrl} alt={post.title || "post"} />
                  ) : (
                    <div className="post-placeholder">No Image</div>
                  )}
                </div>

                <div className="post-body">
                  <div className="post-meta">
                    <span className="post-category">
                      {post.category || "General"}
                    </span>
                    <span className="post-date">{dateText}</span>
                  </div>

                  <h3 className="post-title">{post.title || "Untitled"}</h3>

                  <p className="post-excerpt">
                    {post.content
                      ? post.content.slice(0, 120) +
                        (post.content.length > 120 ? "..." : "")
                      : "No content"}
                  </p>

                  <div className="post-footer">
                    <span className="post-author">
                      {post.author ? `By ${post.author}` : " "}
                    </span>
                    {/* 상세 페이지를 아직 안 만들었으니 링크는 나중에 추가 */}
                    {/* <Link to={`/blog/${post._id}`} className="post-link">Read more →</Link> */}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
