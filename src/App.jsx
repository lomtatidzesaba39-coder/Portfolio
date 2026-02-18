import "./App.css";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">LOMTA</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <h1>Hi, I'm Saba 👋</h1>
        <p>Frontend Developer</p>
        <a href="#projects">
          <button>View Projects</button>
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I build modern and responsive websites using
          HTML, CSS, JavaScript and React.
        </p>
      </section>

{/* PROJECTS */}
<section id="projects" className="projects">
  <h2>My Projects</h2>

  <div className="projects-grid">

    <div className="project-card">
      <div className="project-content">
        <h3>Css Units Guide</h3>
        <p>Built With Html & Css</p>

        <div className="project-buttons">
          <a
            href="https://cssunit.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
          </a>

          <a
            href="https://github.com/lomtatidzesaba39-coder/CSS-Units-Guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Code
          </a>
        </div>
      </div>
    </div>

    <div className="project-card">
      <div className="project-content">
        <h3>Sunnyside Agency Landing Page</h3>
        <p>Built With HTML & CSS </p>

        <div className="project-buttons">
          <a href="https://chipper-meerkat-e989fe.netlify.app/#">Live Demo</a>
          <a href="https://github.com/lomtatidzesaba39-coder/Sunnyside-agency-landing-page">View Code</a>
        </div>
      </div>
    </div>

  </div>
</section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Email: lomtatidzesaba39@gmail.com</p>
      </section>
    </>
  );
}

export default App;
