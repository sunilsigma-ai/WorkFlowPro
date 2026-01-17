import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ User + Role
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  // ✅ Search
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");
      setTasks(res.data);
      setMsg("");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to load tasks ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Delete Task (Admin only)
  const handleDelete = async (id) => {
    if (!isAdmin) return;

    const ok = window.confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    try {
      await API.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setMsg("Task deleted successfully ✅");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Delete failed ❌");
    }
  };

  // ✅ Update Status
  const handleStatusChange = async (id, status) => {
    try {
      const res = await API.put(`/tasks/${id}/status`, { status });

      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status: res.data.status } : t))
      );

      setMsg("Status updated ✅");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Status update failed ❌");
    }
  };

  // ✅ Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const text = `${task.title} ${task.description} ${task.status} ${
        task.assignedTo?.name || ""
      }`.toLowerCase();

      return text.includes(search.toLowerCase());
    });
  }, [tasks, search]);

  // ✅ Status Badge style
  const getStatusBadge = (status) => {
    if (status === "Completed")
      return { bg: "rgba(34,197,94,0.18)", border: "rgba(34,197,94,0.45)" };
    if (status === "In Progress")
      return { bg: "rgba(59,130,246,0.18)", border: "rgba(59,130,246,0.45)" };

    return { bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.18)" };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%)",
        padding: "32px 50px",
        paddingTop: "90px", // ✅ FIX overlap with navbar
        color: "white",
      }}
    >
      {/* Page Title */}
      <div style={{ marginBottom: "14px" }}>
        <h1 style={{ fontSize: "42px", fontWeight: "900", margin: 0 }}>
          Tasks
        </h1>
        <p style={{ marginTop: "6px", fontSize: "15px", opacity: 0.75 }}>
          Search tasks, update status, edit or delete tasks easily.
        </p>
      </div>

      {/* ✅ Sticky Top Bar */}
      <div
        style={{
          position: "sticky",
          top: "0px", // ✅ FIX (always on top)
          zIndex: 100,
          padding: "16px",
          borderRadius: "18px",
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          marginBottom: "22px",
        }}
      >
        {/* Buttons Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              onClick={() => window.history.back()}
              style={{
                padding: "11px 16px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                cursor: "pointer",
                fontWeight: "800",
                fontSize: "14px",
              }}
            >
              ⬅ Back
            </button>

            <button
              onClick={fetchTasks}
              style={{
                padding: "11px 16px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                cursor: "pointer",
                fontWeight: "800",
                fontSize: "14px",
              }}
            >
              🔄 Refresh
            </button>

            {/* ✅ Admin only */}
            {isAdmin && (
              <Link
                to="/create-task"
                style={{
                  padding: "11px 16px",
                  borderRadius: "14px",
                  border: "1px solid rgba(34,197,94,0.45)",
                  background: "rgba(34,197,94,0.18)",
                  color: "white",
                  fontWeight: "900",
                  textDecoration: "none",
                  fontSize: "14px",
                }}
              >
                ➕ Create Task
              </Link>
            )}
          </div>

          <div
            style={{
              padding: "11px 16px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.04)",
              fontWeight: "900",
              fontSize: "14px",
              opacity: 0.95,
            }}
          >
            Total: {filteredTasks.length}
          </div>
        </div>

        {/* Search */}
        <div style={{ marginTop: "14px" }}>
          <input
            type="text"
            placeholder="🔍 Search by title, description, status, assigned user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "13px 14px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              outline: "none",
              fontSize: "14px",
            }}
          />
        </div>
      </div>

      {/* Messages */}
      {loading && (
        <div style={{ padding: "14px 0", opacity: 0.8 }}>
          Loading tasks...
        </div>
      )}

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

      {!loading && filteredTasks.length === 0 && (
        <div
          style={{
            marginTop: "20px",
            padding: "18px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.04)",
            opacity: 0.85,
          }}
        >
          No tasks found.
        </div>
      )}

      {/* Task Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "18px",
          marginTop: "12px",
          paddingBottom: "40px",
        }}
      >
        {filteredTasks.map((task) => {
          const badge = getStatusBadge(task.status);

          return (
            <div
              key={task._id}
              style={{
                borderRadius: "20px",
                padding: "18px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.10)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
              }}
            >
              {/* Title + Status */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                  alignItems: "flex-start",
                }}
              >
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "900",
                    margin: 0,
                    lineHeight: "1.2",
                    maxWidth: "75%",
                  }}
                >
                  {task.title}
                </h3>

                <span
                  style={{
                    padding: "7px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "900",
                    background: badge.bg,
                    border: `1px solid ${badge.border}`,
                    height: "fit-content",
                    whiteSpace: "nowrap",
                  }}
                >
                  {task.status}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  opacity: 0.8,
                  fontSize: "14px",
                  marginTop: "10px",
                  marginBottom: "12px",
                }}
              >
                {task.description || "No description"}
              </p>

              {/* Details */}
              <div
                style={{
                  fontSize: "13px",
                  opacity: 0.85,
                  lineHeight: "1.9",
                }}
              >
                <div>
                  <b>Assigned:</b> {task.assignedTo?.name || "N/A"}
                </div>
                <div>
                  <b>Due:</b>{" "}
                  {task.dueDate ? task.dueDate.slice(0, 10) : "N/A"}
                </div>
              </div>

              {/* Status Dropdown */}
              <div style={{ marginTop: "12px" }}>
                <label style={{ fontSize: "13px", opacity: 0.85 }}>
                  <b>Update Status:</b>
                </label>

                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  style={{
                    width: "100%",
                    marginTop: "8px",
                    padding: "11px 12px",
                    borderRadius: "14px",
                    border: "1px solid rgba(255,255,255,0.15)",
                    background: "rgba(255,255,255,0.06)",
                    color: "white",
                    fontWeight: "800",
                    outline: "none",
                    cursor: "pointer",
                  }}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* Buttons (Admin only) */}
              {isAdmin && (
                <div
                  style={{
                    marginTop: "14px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <Link
                    to={`/edit-task/${task._id}`}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "11px 12px",
                      borderRadius: "14px",
                      background: "rgba(59,130,246,0.18)",
                      border: "1px solid rgba(59,130,246,0.45)",
                      color: "white",
                      fontWeight: "900",
                      textDecoration: "none",
                      fontSize: "14px",
                    }}
                  >
                    ✏ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(task._id)}
                    style={{
                      flex: 1,
                      padding: "11px 12px",
                      borderRadius: "14px",
                      border: "1px solid rgba(255,59,59,0.45)",
                      background: "rgba(255,59,59,0.18)",
                      color: "white",
                      fontWeight: "900",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
