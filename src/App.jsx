
import "./App.css";

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo">
  <img src="/images/logo.png" alt="CHITTOOR FARMS Logo" />
</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO CHITTOOR FARMS</p>
            <h1>Growing Nature,<br />Growing Future!</h1>
            <p>
              Rooted in nature. Growing with passion.
              Building a greener tomorrow through agriculture.
            </p>
            <a href="#about" className="btn">Discover More</a>
          </div>
        </section>

        
<section className="about-section" id="about">
  <div className="about-container">
    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
        alt="Beautiful agricultural fields"
      />
    </div>

    <div className="about-content">
      <p className="eyebrow">ABOUT CHITTOOR FARMS</p>
      <h2>Growing Today,<br />Protecting Tomorrow.</h2>

      <p>
        At CHITTOOR FARMS, we believe agriculture is more than
        farming. It is a commitment to nature, sustainability
        and future generations.
      </p>

      <p>
        Our vision is to celebrate farming, encourage
        sustainable practices and build a greener tomorrow.
      </p>

      <a href="#contact" className="btn">Connect With Us</a>
    </div>
  </div>
</section>


        
<section className="section services" id="services">
  <p className="eyebrow">WHAT WE GROW</p>
  <h2>Our Main Crops</h2>
  <p className="services-intro">
    Celebrating the richness of agriculture through our three
    important crops.
  </p>

  <div className="service-grid">
    <article className="crop-card">
      <img
        src="https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=700"
        alt="Paddy farming"
      />
      <div className="crop-content">
        <h3>🌾 Paddy Farming</h3>
        <p>Growing rice and nurturing the fields that feed us.</p>
      </div>
    </article>

    <article className="crop-card">
      <img
        src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=700"
        alt="Fresh mangoes"
      />
      <div className="crop-content">
        <h3>🥭 Mango Farming</h3>
        <p>Celebrating the sweetness and richness of mango cultivation.</p>
      </div>
    </article>

    <article className="crop-card">
      <img
        src="https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?w=700"
        alt="Sugarcane farming"
      />
      <div className="crop-content">
        <h3>🌱 Sugarcane Farming</h3>
        <p>Growing a valuable crop rooted in agricultural tradition.</p>
      </div>
    </article>
  
  </div>
</section>


        <section className="section gallery" id="gallery">
          <p className="eyebrow">OUR WORLD</p>
          <h2>Life at the Farm</h2>
          <p>More stories and farm moments coming soon.</p>
        </section>

        <section className="contact section" id="contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's Grow Together</h2>
          <p>Chittoor, Andhra Pradesh, India</p>
          <a href="mailto:chittoor.farms@gmail.com">
            chittoor.farms@gmail.com
          </a>

<div className="social-links">
  <a
    href="https://www.instagram.com/chittoor.farms/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Instagram ↗
  </a>

  <a
    href="https://www.facebook.com/profile.php?id=61597865114479"
    target="_blank"
    rel="noopener noreferrer"
  >
    Facebook ↗
  </a>

  <a
    href="https://www.youtube.com/@ChittoorFarmsOfficial"
    target="_blank"
    rel="noopener noreferrer"
  >
    YouTube ↗
  </a>
</div>


        </section>
      </main>

      <footer>
  <p>© {new Date().getFullYear()} CHITTOOR FARMS. All rights reserved.</p>
  <p>Growing Nature, Growing Future!</p>
</footer>
    </>
  );
}

export default App;
