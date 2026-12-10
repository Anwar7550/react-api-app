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

  if (loading) return <p role="status">Loading albums...</p>;
  if (error) return <p role="alert">Could not load albums: {error}</p>;

  return (
    <section className="w-full">
      <h2 className="mb-4 text-center font-sans text-2xl font-semibold text-red-500 sm:text-3xl">
        Axios API data: albums
      </h2>
      <div className="w-full overflow-x-auto rounded-lg">
        <table className="w-full min-w-[440px] border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">User ID</th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">Album ID</th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">Album title</th>
            </tr>
          </thead>
          <tbody>
            {userInfo.map((infooo) => (
              <tr key={infooo.id}>
                <td className="border border-gray-300 p-2">{infooo.userId}</td>
                <td className="border border-gray-300 p-2">{infooo.id}</td>
                <td className="border border-gray-300 p-2">{infooo.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
};

export default Axios;
