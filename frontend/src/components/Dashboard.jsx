import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Student";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // 🔹 GET TASKS FROM BACKEND
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/myapp/tasks/");
      setTasks(res.data);
    } catch (err) {
      console.log("Error fetching tasks", err);
    }
  };

  // 🔹 LOAD TASKS ON PAGE OPEN
  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 ADD TASK TO BACKEND
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await axios.post("http://127.0.0.1:8000/myapp/tasks/", {
        title: title
      });

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.log("Error adding task", err);
    }
  };

  // 🔹 LOGOUT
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

        {/* INPUT */}
        <input
          type="text"
          placeholder="Enter new task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", width: "70%", marginBottom: "10px" }}
        />

        <br />

        {/* ADD BUTTON */}
        <button className="btn-submit" onClick={addTask}>
          Add Task
        </button>

        <br /><br />

        {/* TASK STATS */}
        <p>📋 Total Tasks: {tasks.length}</p>
        <p>✅ Completed Tasks: {tasks.filter(t => t.completed).length}</p>

        <hr />

        {/* TASK LIST */}
        <h3>Your Tasks</h3>

        {tasks.length === 0 ? (
          <p>No tasks yet 🚀</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                margin: "5px 0"
              }}
            >
              {task.completed ? "✅" : "⬜"} {task.title}
            </div>
          ))
        )}

        <br />

        {/* LOGOUT */}
        <button className="btn-submit" onClick={logout}>
          Logout
        </button>

      </div>
    </div>
  );
}