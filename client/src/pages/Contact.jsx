import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, msg: "" });

  function onChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, msg: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus({ loading: false, msg: "Sent." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({ loading: false, msg: "Error. Please try again." });
    }
  }

  return (
    <div className="contact">
      <div className="contact-grid">
        <section>
          <h1>Get in touch with us</h1>
          <p className="muted">
            Fill out the form and we'll contact you shortly.
          </p>

          <form className="form" onSubmit={onSubmit}>
            <div className="row">
              <div>
                <label>Your name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Name"
                  required
                />
              </div>

              <div>
                <label>Your email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@email.com"
                  type="email"
                  required
                />
              </div>
            </div>

            <div>
              <label>Your message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Write your message..."
                rows={6}
                required
              />
            </div>

            <div className="actions">
              <button type="submit" disabled={status.loading}>
                {status.loading ? "Sending..." : "Send"}
              </button>
              {status.msg && <span className="muted">{status.msg}</span>}
            </div>
          </form>
        </section>

        <aside className="imageWrap">
          <img src="/images/contact.png" alt="Contact illustration" />
        </aside>
      </div>

      <hr className="divider" />

      <section className="info">
        <h2>Contact information</h2>
        <div className="info-grid">
          <div>
            <div className="muted small">Email</div>
            <div>analytics@gmail.com</div>
          </div>
          <div>
            <div className="muted small">Number</div>
            <div>(603) 555-0123</div>
          </div>
          <div>
            <div className="muted small">Address</div>
            <div>
              2464 Royal Ln. Mesa,
              <br />
              New Jersey 45463
            </div>
          </div>
          <div>
            <div className="muted small">Socials</div>
            <div>Facebook · Instagram · X</div>
          </div>
        </div>
      </section>
    </div>
  );
}
