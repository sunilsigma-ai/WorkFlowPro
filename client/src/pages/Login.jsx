import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMsg("");

      const res = await API.post("/auth/login", { email, password });

      // ✅ Save token + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed ❌");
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
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        color: "white",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "26px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "900" }}>
          WorkFlowPro
        </h1>
        <p style={{ marginTop: "8px", opacity: 0.75, fontSize: "14px" }}>
          Login to manage tasks & workflow professionally.
        </p>

        {msg && (
          <div
            style={{
              marginTop: "14px",
              padding: "10px 12px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              fontSize: "14px",
            }}
          >
            {msg}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ marginTop: "18px" }}>
          <label style={{ fontSize: "13px", opacity: 0.85, fontWeight: "700" }}>
            Email
          </label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "12px 14px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              outline: "none",
              fontSize: "14px",
            }}
          />

          <label
            style={{
              fontSize: "13px",
              opacity: 0.85,
              fontWeight: "700",
              display: "block",
              marginTop: "14px",
            }}
          >
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "12px 14px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              outline: "none",
              fontSize: "14px",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "18px",
              padding: "12px 14px",
              borderRadius: "14px",
              border: "1px solid rgba(34,197,94,0.35)",
              background: "rgba(34,197,94,0.15)",
              color: "white",
              fontWeight: "900",
              cursor: "pointer",
              fontSize: "15px",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Logging in..." : "✅ Login"}
          </button>
        </form>

        <div style={{ marginTop: "16px", opacity: 0.7, fontSize: "12px" }}>
          Tip: Use admin account to create/edit/delete tasks.
        </div>
      </div>
    </div>
  );
}
