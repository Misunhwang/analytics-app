import { useState } from "react";
import "./Auth.css";

export default function SignIn() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [status, setStatus] = useState({ loading: false, msg: "" });

  function onChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, msg: "" });

    try {
      const res = await fetch("/users/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to sign in");

      setStatus({ loading: false, msg: "Successfully signed in." });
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
        <h1>Sign in</h1>

        <form className="form" onSubmit={onSubmit}>
          <div>
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <div className="labelRow">
              <label>Password</label>
              <a href="/forgot-password" className="forgotLink">
                Lost your password?
              </a>
            </div>

            <input
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              required
            />
          </div>

          <div className="actions">
            <button type="submit" disabled={status.loading} className="fullBtn">
              {status.loading ? "Signing in..." : "Sign in"}
            </button>
            {status.msg && <span className="muted">{status.msg}</span>}
          </div>

          <div className="bottomRow">
            <span className="muted">Don't have an account?</span>
            <a href="/signup">Sign up</a>
          </div>
        </form>
      </section>
    </div>
  );
}
