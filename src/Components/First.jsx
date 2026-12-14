import { useState, useEffect } from "react";

const First = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <section id="posts" className="data-card">
      <div className="loading-state" role="status"><span className="spinner" /> Loading posts...</div>
    </section>
  );
  if (error) return (
    <section id="posts" className="data-card">
      <div className="error-state" role="alert">Could not load posts: {error}</div>
    </section>
  );

  return (
    <section id="posts" className="data-card">
      <header className="data-card-header">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-violet-300">Collection</p>
          <h2 className="text-lg font-bold text-white">Posts</h2>
        </div>
        <span className="method-badge">FETCH / GET</span>
      </header>
      <div className="table-shell">
        <table className="data-table">
          <caption className="sr-only">Posts fetched with the browser fetch API</caption>
          <thead>
            <tr>
              <th>Post ID</th>
              <th>User</th>
              <th>Title</th>
              <th>Body</th>
            </tr>
          </thead>
          <tbody>
            {data.map((post) => (
              <tr key={post.id}>
                <td className="id-cell">#{String(post.id).padStart(3, "0")}</td>
                <td className="text-slate-400">User {post.userId}</td>
                <td className="title-cell">{post.title}</td>
                <td className="body-cell">{post.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default First;
