import axios from "axios";
import { useEffect, useState } from "react";

const Axios = () => {
  const [userInfo, setUserInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/albums")
      .then((response) => {
        setUserInfo(response.data);
      })
      .catch((requestError) => {
        setError(requestError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <section id="albums" className="data-card">
      <div className="loading-state" role="status"><span className="spinner" /> Loading albums...</div>
    </section>
  );
  if (error) return (
    <section id="albums" className="data-card">
      <div className="error-state" role="alert">Could not load albums: {error}</div>
    </section>
  );

  return (
    <section id="albums" className="data-card">
      <header className="data-card-header">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">Library</p>
          <h2 className="text-lg font-bold text-white">Albums</h2>
        </div>
        <span className="method-badge">AXIOS / GET</span>
      </header>
      <div className="table-shell">
        <table className="data-table">
          <caption className="sr-only">Albums fetched with Axios</caption>
          <thead>
            <tr>
              <th>Album ID</th>
              <th>User</th>
              <th>Title</th>
            </tr>
          </thead>
          <tbody>
            {userInfo.map((infooo) => (
              <tr key={infooo.id}>
                <td className="id-cell">#{String(infooo.id).padStart(3, "0")}</td>
                <td className="text-slate-400">User {infooo.userId}</td>
                <td className="title-cell">{infooo.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
};

export default Axios;
