import { useEffect, useState } from "react";
import "../../assig.css";

const skills = ["HTML", "CSS", "JavaScript", "React"];
const projects = [
  { title: "Weather App", description: "Real-time weather dashboard.", tags: ["React", "API"] },
  { title: "Startup Idea Validator", description: "A tool for validating startup ideas.", tags: ["JavaScript", "CSS"] },
];

function App() {
  const [isLightTheme, setIsLightTheme] = useState(
    () => localStorage.getItem("theme") === "light"
  );

  useEffect(() => {
    document.body.classList.toggle("light-theme", isLightTheme);
    localStorage.setItem("theme", isLightTheme ? "light" : "dark");
  }, [isLightTheme]);

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    alert("Thank you for your message!");
  }

  return (
    <>
      <header className="site-header">
        <nav className="navbar">
          <div className="logo">VM</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><button className="theme-toggle" type="button" aria-label="Toggle theme" onClick={() => setIsLightTheme((current) => !current)}>{isLightTheme ? "🌞" : "🌛"}</button></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <h1 className="hero-title">Hi I&apos;m Veerappa</h1>
          <p className="tagline">I build beautiful, fast, accessible websites</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </section>

        <section className="about-section" id="about">
          <h2>About Me</h2>
          <div className="about-content">
            <figure className="profile-picture">
              <img src="/profile.jpeg" alt="Veerappa profile picture" width="200" height="200" />
              <figcaption>Veerappa - Web Developer</figcaption>
            </figure>
            <div className="about-text"><p>I&apos;m a passionate web developer.</p></div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <h2>Skills</h2>
          <div className="skills-grid">
            {skills.map((skill) => <div className="skills-item" key={skill}>{skill}</div>)}
          </div>
        </section>

        <section className="project-section" id="projects">
          <h2>My Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                <a href="#contact" className="btn btn-primary">Live Demo</a>
                <a href="https://github.com/veerappa-m" className="btn btn-secondary" target="_blank" rel="noreferrer">GitHub</a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2>Get In Touch</h2>
          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="form-group"><label htmlFor="name">Name</label><input id="name" name="name" type="text" required /></div>
            <div className="form-group"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
            <div className="form-group"><label htmlFor="message">Message</label><textarea name="message" id="message" required rows="5" /></div>
            <button id="submit" type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <footer id="footer">
        <p>&copy; {new Date().getFullYear()} Veerappa. Built with React.</p>
        <br />
        <nav>
          <a href="https://github.com/veerappa-m" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://github.com/veerappa-m" target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </footer>
    </>
  );
}

export default App;
