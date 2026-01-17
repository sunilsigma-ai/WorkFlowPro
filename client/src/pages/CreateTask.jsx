import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function CreateTask() {
  const navigate = useNavigate();

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");

  // ✅ Fetch users for dropdown
  const fetchUsers = async () => {
    try {
      const res = await API.get("/auth/users");
      setUsers(res.data || []);
    } catch (err) {
      setMsg("Failed to load users ❌");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Create Task
  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!assignedTo) {
      setMsg("Please select a user to assign task ❌");
      return;
    }

    try {
      setLoading(true);
      setMsg("");

      await API.post("/tasks", {
        title,
        description,
        assignedTo,
        dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      });

      alert("Task Created Successfully ✅");
      navigate("/tasks");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Task creation failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%)",
        padding: "110px 50px 40px", // ✅ navbar fixed padding
        color: "white",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "18px" }}>
          <h1 style={{ fontSize: "40px", fontWeight: "900", margin: 0 }}>
            ➕ Create Task
          </h1>
          <p style={{ marginTop: "8px", fontSize: "14px", opacity: 0.75 }}>
            Add a new task, assign to a user and set due date.
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            padding: "22px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          }}
        >
          {msg && (
            <div
              style={{
                marginBottom: "14px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: "14px",
              }}
            >
              {msg}
            </div>
          )}

          <form onSubmit={handleCreateTask}>
            {/* Title */}
            <label style={{ fontWeight: "800", fontSize: "14px" }}>
              Task Title
            </label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                outline: "none",
                fontSize: "14px",
                marginBottom: "14px",
              }}
            />

            {/* Description */}
            <label style={{ fontWeight: "800", fontSize: "14px" }}>
              Description
            </label>
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                outline: "none",
                fontSize: "14px",
                marginBottom: "14px",
                height: "120px",
                resize: "none",
              }}
            />

            {/* Assign To */}
            <label style={{ fontWeight: "800", fontSize: "14px" }}>
              Assign To
            </label>
            <select
              value={assignedTo}
              required
              onChange={(e) => setAssignedTo(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                outline: "none",
                fontSize: "14px",
                marginBottom: "14px",
                cursor: "pointer",
              }}
            >
              <option value="">-- Select User --</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>

            {/* Due Date */}
            <label style={{ fontWeight: "800", fontSize: "14px" }}>
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                outline: "none",
                fontSize: "14px",
                marginBottom: "18px",
              }}
            />

            {/* Buttons */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(34,197,94,0.45)",
                background: "rgba(34,197,94,0.18)",
                color: "white",
                fontWeight: "900",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              {loading ? "Creating..." : "✅ Create Task"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/tasks")}
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                fontWeight: "900",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              ⬅ Back to Tasks
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
