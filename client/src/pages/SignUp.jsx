import { useState } from "react";
import "./Auth.css";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "Design / UX",
    password: "",
    agreed: false,
  });

  const [status, setStatus] = useState({ loading: false, msg: "" });

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, msg: "" });

    try {
      const res = await fetch("/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          department: form.department,
          password: form.password,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to sign up");

      setStatus({ loading: false, msg: "Account created." });

      setForm({
        name: "",
        email: "",
        department: "Design / UX",
        password: "",
        agreed: false,
      });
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
        <h1>Sign up</h1>

        <form className="form" onSubmit={onSubmit}>
          <div>
            <label>Name</label>
            <input name="name" value={form.name} onChange={onChange} required />
          </div>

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
            <label>Department</label>
            <select
              name="department"
              value={form.department}
              onChange={onChange}
              required
            >
              <option value="Design / UX">Design / UX</option>
              <option value="Development">Development</option>
              <option value="Product">Product</option>
              <option value="Audit">Audit</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              required
            />
          </div>

          <label className="checkboxRow">
            <input
              type="checkbox"
              name="agreed"
              checked={form.agreed}
              onChange={onChange}
              required
            />
            <span className="muted">I agree to Analytics terms of service</span>
          </label>

          <div className="actions">
            <button type="submit" disabled={status.loading}>
              {status.loading ? "Signing up..." : "Sign up"}
            </button>
            {status.msg && <span className="muted">{status.msg}</span>}
          </div>

          <div className="linkRow">
            <span className="muted">Already have an account?</span>{" "}
            <a href="/signin">Sign in</a>
          </div>
        </form>
      </section>
    </div>
  );
}
