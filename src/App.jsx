import { useState } from 'react';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const skills = [
    { name: 'Core Java', category: 'Backend' },
    { name: 'Advanced Java (JSP & Servlets)', category: 'Backend' },
    { name: 'Spring Boot', category: 'Backend' },
    { name: 'Spring Framework', category: 'Backend' },
    { name: 'Spring AI', category: 'Backend' },
    { name: 'Microservices Basics', category: 'Backend' },
    { name: 'Collection Framework', category: 'Backend' },
    { name: 'JDBC & REST APIs', category: 'Backend' },
    { name: 'MySQL & MongoDB', category: 'Database' },
    { name: 'DSA & Problem Solving', category: 'Core' },
    { name: 'HTML5, CSS3 & JavaScript', category: 'Frontend' },
    { name: 'React & Express.js', category: 'Frontend' },
    { name: 'Power BI', category: 'Tools' },
    { name: 'Git, GitHub & AI Tools', category: 'Tools' },
  ];

  const projects = [
    {
      title: 'Full-Stack E-Commerce Web Application',
      desc: 'Built a complete e-commerce platform with product catalog, localStorage shopping cart, checkout flow, order history, and a dedicated Seller Master Panel for CRUD operations.',
      tech: ['Node.js', 'Express.js', 'JavaScript', 'REST API', 'HTML/CSS'],
      link: 'https://github.com'
    },
    {
      title: 'Product Management RESTful API & MongoDB CRUD',
      desc: 'Engineered scalable RESTful endpoints supporting Create, Read, Update, and Delete operations on product inventory backed by MongoDB and Mongoose schema validation.',
      tech: ['Express.js', 'MongoDB', 'Mongoose', 'RESTful Routing'],
      link: 'https://github.com'
    },
    {
      title: 'Java Backend & Spring Boot Service Architecture',
      desc: 'Designed modular backend services using Java Collection Framework, JDBC, Spring Boot, and MySQL with clean layered architecture (Controller, Service, Repository).',
      tech: ['Core Java', 'Spring Boot', 'Spring AI', 'JDBC', 'MySQL'],
      link: 'https://github.com'
    }
  ];

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">Sajjadul.dev</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="badge">University Silver Medalist (BCA 2nd Rank Holder)</div>
        <h1>Sajjadul Haque Ansari</h1>
        <h2>Java Backend Developer | Spring Boot & Full-Stack Enthusiast</h2>
        <p>
          MCA student at GLA University, Mathura and BCA Silver Medalist from ICFAI University, Raipur.
          Passionate about building scalable Java backend architectures, RESTful APIs, and modern web applications.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">Explore Projects</a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub Profile
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section id="about" className="section">
        <h2 className="section-title">About & Key Achievement</h2>
        <p className="section-subtitle">Academic excellence combined with strong backend engineering fundamentals.</p>

        <div className="achievement-box">
          <div className="medal-icon">2nd</div>
          <div>
            <h3 style={{ color: '#facc15', marginBottom: '4px' }}>
              Silver Medalist — 2nd Rank in University (BCA)
            </h3>
            <p style={{ color: '#e2e8f0' }}>
              Awarded the Silver Medal for securing 2nd Rank across the entire university in Bachelor of Computer Applications at ICFAI University, Raipur (2023–2026).
            </p>
          </div>
        </div>

        <div className="card">
          <p>
            I am an aspiring <strong>Java Backend Developer</strong> with a solid foundation in Data Structures & Algorithms, Core & Advanced Java (JSP, Servlets, JDBC, Collection Framework), and the Spring ecosystem (Spring Boot, Spring Framework, Spring AI, Microservices). Alongside backend engineering, I have hands-on experience with MySQL, MongoDB, React, Express.js, and Power BI for data visualization.
          </p>
        </div>
      </section>

      <section id="education" className="section">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic journey in Computer Applications.</p>

        <div className="grid-2">
          <div className="card">
            <div className="meta">2026 – Present (Pursuing)</div>
            <h3>Master of Computer Applications (MCA)</h3>
            <p style={{ color: '#94a3b8', marginBottom: '8px' }}>GLA University, Mathura</p>
            <p>Focusing on enterprise backend systems, distributed computing, and full-stack web technologies.</p>
          </div>

          <div className="card">
            <div className="meta">2023 – 2026 | Silver Medalist (Rank 2)</div>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p style={{ color: '#94a3b8', marginBottom: '8px' }}>ICFAI University, Raipur</p>
            <p>Graduated with 2nd University Rank; built strong fundamentals in Java, DBMS, Operating Systems, and Web Development.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Filter my tech stack by domain.</p>

        <div className="filter-bar">
          {['All', 'Backend', 'Database', 'Frontend', 'Core', 'Tools'].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-container">
          {filteredSkills.map((skill) => (
            <div key={skill.name} className="skill-chip">
              {skill.name} <span>• {skill.category}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Practical applications built using Java, Spring Boot, and Full-Stack technologies.</p>

        <div className="grid-3">
          {projects.map((proj) => (
            <div key={proj.title} className="card">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <div className="tech-tags">
                {proj.tech.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
              <div style={{ marginTop: '18px' }}>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ padding: '7px 14px', fontSize: '0.85rem', display: 'inline-block' }}
                >
                  View Code on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Open to Java Backend Developer internships, roles, and project collaborations.</p>

        <div className="contact-grid">
          <div className="contact-item">
            <h4>Email</h4>
            <a href="mailto:ansarisajjadul@gmail.com">ansarisajjadul@gmail.com</a>
          </div>
          <div className="contact-item">
            <h4>Phone</h4>
            <a href="tel:+917415963783">+91 7415963783</a>
          </div>
          <div className="contact-item">
            <h4>LinkedIn</h4>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              sajjadul-haque-ansari
            </a>
          </div>
          <div className="contact-item">
            <h4>GitHub</h4>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              sajjadulansari7845-star
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send a Quick Message</h3>
          {submitted && (
            <p style={{ color: '#4ade80', fontWeight: '600' }}>
              Thank you! Your message has been received.
            </p>
          )}
          <input
            type="text"
            placeholder="Your Name"
            required
            value={formData.name}            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <textarea
            rows="4"
            placeholder="Write your message here..."
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          ></textarea>
          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
            Send Message
          </button>
        </form>
      </section>
      <footer>2026 Sajjadul Haque Ansari | Built with React.js</footer>
    </div>
  );
}
export default App;
