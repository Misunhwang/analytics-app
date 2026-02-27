import { useState } from "react";
import "./Auth.css";

export default function RestorePassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ loading: false, msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, msg: "" });

    try {
      const res = await fetch("/users/restore-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to send");

      setStatus({
        loading: false,
        msg: data?.message || "Sent.",
      });
      setEmail("");
    } catch (err) {
      setStatus({
        loading: false,
        msg: err?.message || "Error. Please try again.",
      });
    }
  }

  return (
    <div className="auth">
      <section className="auth-container">
        <h1 style={{ textAlign: "center" }}>Restore password</h1>

        <form className="form" onSubmit={onSubmit}>
          <div>
            <label>Your email</label>
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="actions">
            <button
              type="submit"
              disabled={status.loading}
              className="fullWide"
            >
              {status.loading ? "Sending..." : "Send"}
            </button>
          </div>

          {status.msg ? (
            <div className="muted" style={{ fontSize: 12 }}>
              {status.msg}
            </div>
          ) : null}

          <div className="linkRow" style={{ textAlign: "left" }}>
            <a href="/signin">Sign in</a>
          </div>
        </form>
      </section>
    </div>
  );
}
