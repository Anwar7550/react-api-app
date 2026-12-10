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

  if (loading) return <p role="status">Loading users...</p>;
  if (error) return <p role="alert">Could not load users: {error}</p>;

  return (
    <section className="w-full">
      <h2 className="mb-4 text-center font-sans text-2xl font-semibold text-red-500 sm:text-3xl">
        Axios API data: users
      </h2>
      <div className="w-full overflow-x-auto rounded-lg">
        <table className="w-full min-w-[520px] table-fixed border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">User ID</th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">User Name</th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">User Email</th>
            </tr>
          </thead>
          <tbody>
            {userdata.map((data) => (
              <tr key={data.id}>
                <td className="border border-gray-300 p-2">{data.id}</td>
                <td className="border border-gray-300 p-2">{data.name}</td>
                <td className="break-all border border-gray-300 p-2">{data.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Second;
