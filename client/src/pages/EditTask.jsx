import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");

  // ✅ Load task by ID
  const fetchTask = async () => {
    try {
      const res = await API.get("/tasks");
      const task = res.data.find((t) => t._id === id);

      if (!task) {
        setMsg("Task not found ❌");
        setLoading(false);
        return;
      }

      setTitle(task.title || "");
      setDescription(task.description || "");
      setStatus(task.status || "Pending");
      setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    } catch (err) {
      setMsg("Failed to load task ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, []);

  // ✅ Update Task
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMsg("");

      await API.put(`/tasks/${id}`, {
        title,
        description,
        status,
        dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      });

      alert("Task Updated Successfully ✅");
      navigate("/tasks");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Update failed ❌");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%)",
          color: "white",
          padding: "110px 50px 40px",
        }}
      >
        <p style={{ opacity: 0.8 }}>Loading task...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%)",
        padding: "110px 50px 40px",
        color: "white",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "18px" }}>
          <h1 style={{ fontSize: "40px", fontWeight: "900", margin: 0 }}>
            ✏ Edit Task
          </h1>
          <p style={{ marginTop: "8px", fontSize: "14px", opacity: 0.75 }}>
            Update task details, status and due date.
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

          <form onSubmit={handleUpdate}>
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

            {/* Status */}
            <label style={{ fontWeight: "800", fontSize: "14px" }}>
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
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
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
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
              disabled={saving}
              style={{
                width: "100%",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid rgba(59,130,246,0.45)",
                background: "rgba(59,130,246,0.18)",
                color: "white",
                fontWeight: "900",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              {saving ? "Updating..." : "✅ Update Task"}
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
