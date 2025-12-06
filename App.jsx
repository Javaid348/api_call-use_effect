import { Routes, Route, Link } from "react-router-dom";
import Users from "./components/Users.jsx";
import "./App.css";

const Home = () => (
  <>
    <div className="hero-section">
      <h1>Welcome to Our Awesome App!</h1>
      <p>Discover amazing features and connect with talented users.</p>
    </div>

    <div className="content-grid">
      <div className="content-card">
        <h3>Feature One</h3>
        <p>Explore the first amazing feature of our application.</p>
      </div>
      <div className="content-card">
        <h3>Feature Two</h3>
        <p>Discover the second incredible feature we have to offer.</p>
      </div>
      <div className="content-card">
        <h3>User Profiles</h3>
        <p>Connect with our talented users and see their profiles.</p>
      </div>
    </div>
  </>
);

function App() {
  return (
    <>
      <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </>
  );
}

export default App;
