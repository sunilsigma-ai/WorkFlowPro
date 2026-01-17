import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 999,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.10)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "16px 22px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: "rgba(59,130,246,0.18)",
              border: "1px solid rgba(59,130,246,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "900",
              color: "white",
            }}
          >
            WP
          </div>

          <div>
            <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "900", color: "white" }}>
              WorkFlowPro
            </h2>
            <p style={{ margin: 0, fontSize: "12px", opacity: 0.7, color: "white" }}>
              Task Management System
            </p>
          </div>
        </div>

        {/* Center Links */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link
            to="/dashboard"
            style={{
              textDecoration: "none",
              padding: "10px 14px",
              borderRadius: "14px",
              fontWeight: "800",
              fontSize: "14px",
              color: "white",
              background: isActive("/dashboard")
                ? "rgba(34,197,94,0.18)"
                : "rgba(255,255,255,0.06)",
              border: isActive("/dashboard")
                ? "1px solid rgba(34,197,94,0.45)"
                : "1px solid rgba(255,255,255,0.12)",
            }}
          >
            🏠 Dashboard
          </Link>

          <Link
            to="/tasks"
            style={{
              textDecoration: "none",
              padding: "10px 14px",
              borderRadius: "14px",
              fontWeight: "800",
              fontSize: "14px",
              color: "white",
              background: isActive("/tasks")
                ? "rgba(59,130,246,0.18)"
                : "rgba(255,255,255,0.06)",
              border: isActive("/tasks")
                ? "1px solid rgba(59,130,246,0.45)"
                : "1px solid rgba(255,255,255,0.12)",
            }}
          >
            📌 Tasks
          </Link>

          <Link
            to="/create-task"
            style={{
              textDecoration: "none",
              padding: "10px 14px",
              borderRadius: "14px",
              fontWeight: "900",
              fontSize: "14px",
              color: "white",
              background: isActive("/create-task")
                ? "rgba(34,197,94,0.18)"
                : "rgba(34,197,94,0.14)",
              border: "1px solid rgba(34,197,94,0.45)",
            }}
          >
            ➕ Create Task
          </Link>
        </div>

        {/* Right User + Logout */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "white",
              fontSize: "13px",
              fontWeight: "800",
            }}
          >
            👤 {user?.name || "User"} ({user?.role || "role"})
          </div>

          <button
            onClick={handleLogout}
            style={{
              padding: "10px 14px",
              borderRadius: "14px",
              border: "1px solid rgba(255,59,59,0.45)",
              background: "rgba(255,59,59,0.18)",
              color: "white",
              fontWeight: "900",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
