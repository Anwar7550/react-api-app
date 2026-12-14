import axios from "axios";
import { useState, useEffect } from "react";

const Second = () => {
  const [userdata, setUserdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUserdata(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <section id="users" className="data-card">
      <div className="loading-state" role="status"><span className="spinner" /> Loading users...</div>
    </section>
  );
  if (error) return (
    <section id="users" className="data-card">
      <div className="error-state" role="alert">Could not load users: {error}</div>
    </section>
  );

  return (
    <section id="users" className="data-card">
      <header className="data-card-header">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Directory</p>
          <h2 className="text-lg font-bold text-white">Users</h2>
        </div>
        <span className="method-badge">AXIOS / GET</span>
      </header>
      <div className="table-shell">
        <table className="data-table">
          <caption className="sr-only">Users fetched with Axios</caption>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {userdata.map((data) => (
              <tr key={data.id}>
                <td className="id-cell">#{String(data.id).padStart(2, "0")}</td>
                <td className="title-cell">{data.name}</td>
                <td><a className="text-cyan-300 hover:text-cyan-200" href={`mailto:${data.email}`}>{data.email}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Second;
