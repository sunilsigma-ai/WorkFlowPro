import { Link } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%)",
        color: "white",
        padding: "110px 50px 40px", // ✅ Navbar fixed hai isliye top padding
      }}
    >
      {/* Header */}
      <div style={{ maxWidth: "1200px", margin: "auto" }}>
        <h1
          style={{
            fontSize: "46px",
            fontWeight: "900",
            margin: 0,
            letterSpacing: "0.5px",
          }}
        >
          Dashboard
        </h1>

        <p style={{ marginTop: "8px", fontSize: "15px", opacity: 0.75 }}>
          Welcome back 👋 Manage your tasks and workflow smoothly.
        </p>

        {/* Profile Card */}
        <div
          style={{
            marginTop: "20px",
            padding: "18px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "900" }}>
              👤 {user?.name || "User"}
            </h2>
            <p style={{ margin: "6px 0 0", opacity: 0.75, fontSize: "14px" }}>
              {user?.email || "No email"}
            </p>
          </div>

          <div
            style={{
              padding: "10px 14px",
              borderRadius: "999px",
              fontWeight: "900",
              fontSize: "13px",
              background: "rgba(34,197,94,0.18)",
              border: "1px solid rgba(34,197,94,0.45)",
            }}
          >
            Role: {user?.role || "N/A"}
          </div>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px",
          }}
        >
          {/* Tasks Card */}
          <div
            style={{
              padding: "18px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "900" }}>
              📌 View Tasks
            </h3>
            <p style={{ marginTop: "8px", opacity: 0.75, fontSize: "14px" }}>
              See all tasks, update status, edit and manage workflow.
            </p>

            <Link
              to="/tasks"
              style={{
                display: "inline-block",
                marginTop: "12px",
                padding: "11px 14px",
                borderRadius: "14px",
                background: "rgba(59,130,246,0.18)",
                border: "1px solid rgba(59,130,246,0.45)",
                color: "white",
                fontWeight: "900",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Go to Tasks →
            </Link>
          </div>

          {/* Create Task Card */}
          <div
            style={{
              padding: "18px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "900" }}>
              ➕ Create Task
            </h3>
            <p style={{ marginTop: "8px", opacity: 0.75, fontSize: "14px" }}>
              Add a new task, assign to users and set due date.
            </p>

            <Link
              to="/create-task"
              style={{
                display: "inline-block",
                marginTop: "12px",
                padding: "11px 14px",
                borderRadius: "14px",
                background: "rgba(34,197,94,0.18)",
                border: "1px solid rgba(34,197,94,0.45)",
                color: "white",
                fontWeight: "900",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Create Task →
            </Link>
          </div>

          {/* Tips Card */}
          <div
            style={{
              padding: "18px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "900" }}>
              ⚡ Quick Tips
            </h3>
            <p style={{ marginTop: "8px", opacity: 0.75, fontSize: "14px" }}>
              Use search to quickly find tasks and update progress easily.
            </p>

            <div
              style={{
                marginTop: "12px",
                padding: "12px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                fontSize: "13px",
                opacity: 0.9,
                lineHeight: "1.6",
              }}
            >
              ✅ Pending → In Progress → Completed <br />
              🔍 Search by title / status / assigned user
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
