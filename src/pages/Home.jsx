
function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">EXPLORE THE WORLD WITH US</p>

          <h1>
            Discover Your Next
            <br />
            <span>Beautiful Journey</span>
          </h1>

          <p className="hero-description">
            Explore beautiful destinations, experience amazing adventures
            and create unforgettable memories.
          </p>

          <div className="hero-buttons">
            <a href="/destinations" className="primary-btn">
              Explore Destinations
            </a>

            <a href="/packages" className="secondary-btn">
              View Packages
            </a>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span>🌍</span>
          <h3>Beautiful Destinations</h3>
          <p>Discover the most amazing places around the world.</p>
        </div>

        <div className="feature-card">
          <span>🏕️</span>
          <h3>Adventure Trips</h3>
          <p>Enjoy memorable adventures and travel experiences.</p>
        </div>

        <div className="feature-card">
          <span>💰</span>
          <h3>Affordable Packages</h3>
          <p>Travel with budget-friendly tour packages.</p>
        </div>
      </section>

      <section className="about-section">
        <h2>Welcome to TravelVista</h2>
        <p>
          TravelVista helps travelers explore India's beautiful
          destinations, book tour packages and enjoy memorable trips.
          Discover mountains, beaches, forests and cultural places
          with us.
        </p>
      </section>

      <footer className="footer">
        <p>© 2026 TravelVista | Explore • Travel • Enjoy</p>
      </footer>
    </div>
  );
}

export default Home;
