
import React from "react";
import "./App.css";
import rohitImage from "./assets/rohit.png";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">ROHIT<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">Let's Talk ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">HELLO, I'M ROHIT KUMAR</p>

          <h1>
            Creative<br />
            <span>Frontend</span><br />
            Developer.
          </h1>

          <p className="hero-description">
            I create clean, modern and responsive websites
            using HTML, CSS and React.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>
          </div>

          <div className="hero-footer">
            <span>Frontend Developer</span>
            <span>India · Open to Opportunities</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-frame">
            <img src={rohitImage} alt="Rohit Kumar" />
          </div>

          <div className="image-label">
            <span>01 / DEVELOPER</span>
            <h3>Design. Code. Create.</h3>
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <p className="section-label">01 — ABOUT ME</p>

        <div className="about-grid">
          <h2>
            Building digital<br />
            experiences with<br />
            <span>creativity & code.</span>
          </h2>

          <div className="about-text">
            <p>
              I'm Rohit Kumar, an aspiring Frontend Developer
              and MCA student who enjoys creating modern
              websites and user-friendly interfaces.
            </p>

            <p>
              I work with HTML, CSS and React to turn ideas
              into responsive web experiences. I'm always
              learning new skills and improving my work.
            </p>

            <a href="#contact" className="text-link">
              Let's work together ↗
            </a>
          </div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <p className="section-label">02 — MY SKILLS</p>
        <h2>Tools I use to create.</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <span>01</span>
            <h3>HTML5</h3>
            <p>Website Structure</p>
          </div>

          <div className="skill-card">
            <span>02</span>
            <h3>CSS3</h3>
            <p>Styling & Responsive Design</p>
          </div>

          <div className="skill-card">
            <span>03</span>
            <h3>JavaScript</h3>
            <p>Interactive Web Pages</p>
          </div>

          <div className="skill-card">
            <span>04</span>
            <h3>React.js</h3>
            <p>Modern UI Development</p>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <p className="section-label">03 — SELECTED WORK</p>

        <div className="project-heading">
          <h2>Projects I've built.</h2>
          <p>My recent development work.</p>
        </div>

        <div className="project-grid">
          <div className="project-card">
            <div className="project-image">
              <img
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
                alt="RiderRent Vehicle Rental"
              />
            </div>

            <div className="project-info">
              <div>
                <h3>RiderRent</h3>
                <p>Vehicle Rental Website · React</p>
              </div>

              <a
                href="http://rider-rent-6ztghqpyc-rohitkaliraman.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                ↗
              </a>
            </div>

            <div className="project-links">
              <a
                href="http://rider-rent-6ztghqpyc-rohitkaliraman.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/Rohitkaliraman/RiderRent.git"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <img
                src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80"
                alt="Portfolio Website"
              />
            </div>

            <div className="project-info">
              <div>
                <h3>Personal Portfolio</h3>
                <p>Responsive Portfolio · React</p>
              </div>
              <a href="#home">↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="section-label">04 — CONTACT</p>

        <h2>
          Let's work<br />
          <span>together.</span>
        </h2>

        <p>
          Have a project or job opportunity?
          Feel free to contact me.
        </p>

        <div className="contact-info">
          <a href="mailto:rohitgangoh1009@gmail.com">
            ✉ rohitgangoh1009@gmail.com
          </a>

          <a href="tel:+919411051497">
            ☎ 9411051497
          </a>

          <a
            href="https://github.com/Rohitkaliraman/RiderRent.git"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="http://rider-rent-6ztghqpyc-rohitkaliraman.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            RiderRent Live Project ↗
          </a>

          <a
            href="https://www.linkedin.com/in/rohit-kumar-91154331b"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

        <a
          href="mailto:rohitgangoh1009@gmail.com"
          className="primary-btn"
        >
          Send Me a Message ↗
        </a>
      </section>

      <footer>
        <a href="#home" className="logo">ROHIT<span>.</span></a>
        <p>© 2026 Rohit Kumar · Frontend Developer</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
