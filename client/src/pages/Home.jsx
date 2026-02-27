import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>The Analytics</h1>
        <p className="subtitle">Insights. Trends. Data-driven thinking.</p>
        <div className="hero-actions">
          <a href="/signup" className="primaryBtn">
            Get started
          </a>
          <a href="/blog" className="secondaryBtn">
            Explore blog
          </a>
        </div>
      </section>

      <section className="features">
        <h2>What we offer</h2>
        <div className="feature-grid">
          <div>
            <h3>Data-driven articles</h3>
            <p>
              Read insights and analytical perspectives on business, technology,
              and product strategy.
            </p>
          </div>
          <div>
            <h3>Expert perspectives</h3>
            <p>
              Contributions from professionals across Design, Development,
              Product, and Audit.
            </p>
          </div>
          <div>
            <h3>Community engagement</h3>
            <p>
              Connect with our team and share your thoughts through interactive
              discussions.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Join The Analytics</h2>
        <p>Create your account to stay updated with the latest insights.</p>
        <a href="/signup" className="primaryBtn">
          Sign up
        </a>
      </section>
    </div>
  );
}
