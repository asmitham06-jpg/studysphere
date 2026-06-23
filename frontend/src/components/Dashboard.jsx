import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Student";

  const logout = () => {
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h1>📚 StudySphere Dashboard</h1>

        <h2>Welcome, {username}! 👋</h2>

        <hr />

        <p>📋 Total Tasks : 0</p>
        <p>✅ Completed Tasks : 0</p>
        <p>⏰ Pomodoro Sessions : 0</p>

        <br />

        <button className="btn-submit">
          Add Task
        </button>

        <br />
        <br />

        <button className="btn-submit" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}