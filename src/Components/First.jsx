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

  if (loading) return <p role="status">Loading posts...</p>;
  if (error) return <p role="alert">Could not load posts: {error}</p>;

  return (
    <section className="w-full">
      <h2 className="mb-4 text-center font-sans text-2xl font-semibold text-red-500 sm:text-3xl">
        API data in React.jsx
      </h2>
      <div className="w-full overflow-x-auto rounded-lg">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">
                User ID
              </th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">
                ID
              </th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">
                Post Title
              </th>
              <th className="border border-gray-300 bg-gray-100 p-2 text-left">
                Post Body
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((post) => (
              <tr key={post.id}>
                <td className="border border-gray-300 p-2 text-center">{post.userId}</td>
                <td className="border border-gray-300 p-2 text-center">{post.id}</td>
                <td className="border border-gray-300 p-2">{post.title}</td>
                <td className="border border-gray-300 p-2">{post.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default First;
