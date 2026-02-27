import "./Auth.css";

export default function NotFound() {
  return (
    <div className="auth">
      <section
        className="auth-container"
        style={{ textAlign: "center", maxWidth: 520 }}
      >
        <img
          src="/images/notfound.png"
          alt="Not found"
          style={{
            width: "100%",
            maxWidth: 360,
            height: "auto",
            margin: "0 auto 18px",
            display: "block",
          }}
        />

        <h1 style={{ marginBottom: 10 }}>Page not found</h1>
        <p className="muted" style={{ marginBottom: 18 }}>
          Sorry, we couldn’t find the page you’re looking for.
        </p>

        <a href="/" style={{ display: "inline-block" }}>
          <button type="button" className="fullWide" style={{ width: 180 }}>
            Go to main page
          </button>
        </a>
      </section>
    </div>
  );
}
