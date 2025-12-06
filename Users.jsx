import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Users() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(res.data);
      } catch (err) {
        setError("Failed to fetch users. Please try again later.");
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    fetchUsers();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>Loading Users...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <span className="error-icon">😞</span>
        <h2>Oops! Something went wrong.</h2>
        <p>{error}</p>
        <button onClick={handleRetry}>Try Again</button>
      </div>
    );
  }

  return (
    <>
      <div className="hero-section">
        <h1>Our Talented Users</h1>
        <p>Here is a list of talented individuals from our community.</p>
      </div>

      <div className="content-grid">
        {data.map((user) => (
          <div key={user.id} className="content-card">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
            <p><strong>Website:</strong> {user.website}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;
