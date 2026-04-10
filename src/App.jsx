import React, { useEffect, useState } from 'react';
import ThreeBackground from './components/ThreeBackground';
import CertificationSection from './components/CertificationSection';
import Contact from './components/Contact';

function App() {
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [mobileMenuActive, setMobileMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Scroll Reveal implementation for React
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.15, rootMargin: '0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealObserver.disconnect();
    };
  }, []);

  const toggleMenu = () => setMobileMenuActive(!mobileMenuActive);
  const closeMenu = () => setMobileMenuActive(false);

  return (
    <>
      <ThreeBackground />

      <nav id="navbar" className={navbarScrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          <div className="logo">Venu<span>.ai</span></div>
          <ul className={`nav-links ${mobileMenuActive ? 'active' : ''}`}>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          </ul>
          <div className="hamburger" onClick={toggleMenu}>
            <i className={`fas ${mobileMenuActive ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="fullscreen-section">
        <div className="hero-content reveal">
          <h1 className="glitch" data-text="Venu V">Venu V</h1>
          <h2 className="subtitle">Aspiring Data Scientist | AI</h2>
          <p className="tagline">Leveraging Deep Learning, Generative AI, and RAG to drive insights from complex data.</p>
          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">View My Work <i className="fas fa-arrow-right"></i></a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
          <div className="social-links-hero">
            <a href="https://github.com/venuvone8" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/venuvone8" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="mailto:venuvone8@gmail.com"><i className="fas fa-envelope"></i></a>
          </div>
        </div>
        <div className="scroll-indicator">
          <a href="#about"><i className="fas fa-chevron-down"></i></a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container reveal-on-scroll">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="about-grid">
          <div className="about-text glass-card">
            <p>
              I am a highly motivated <strong>Aspiring Data Scientist</strong> with a Master's degree in Computer Applications and practical internship experience at Rubixe-AI Solutions.
            </p>
            <p>
              Proficient in <strong>Python, SQL, and statistical analysis</strong>, with strong capabilities in building both supervised and unsupervised machine learning models.
            </p>
            <p>
              I am actively seeking to leverage my expertise in <strong>Generative AI, RAG, and Deep Learning</strong> to analyze complex datasets, build intelligent agentic systems, and drive meaningful business insights.
            </p>
            <div className="about-details">
              <div className="detail-item"><i className="fas fa-map-marker-alt"></i> Bangalore, Karnataka</div>
              <div className="detail-item"><i className="fas fa-graduation-cap"></i> MCA Graduate (9.13 CGPA)</div>
            </div>
          </div>
          <div className="about-image glass-card">
            {/* Placeholder for user's photo */}
            <div className="avatar-placeholder">
              <i className="fas fa-user-astronaut"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container reveal-on-scroll">
        <h2 className="section-title">Technical <span>Skills</span></h2>
        <div className="skills-grid">
          <div className="skill-category glass-card">
            <div className="skill-icon"><i className="fas fa-chart-line"></i></div>
            <h3>Data Science</h3>
            <ul className="skill-list">
              <li><span>Python</span> (Numpy, Pandas)</li>
              <li><span>Applied Statistics</span> & Analysis</li>
              <li><span>Data Visualization</span></li>
              <li><span>SQL</span> (Retrieval, Modeling)</li>
              <li><span>EDA</span> & Feature Engineering</li>
            </ul>
          </div>
          <div className="skill-category glass-card">
            <div className="skill-icon"><i className="fas fa-brain"></i></div>
            <h3>Machine Learning</h3>
            <ul className="skill-list">
              <li><span>Supervised & Unsupervised</span> Models</li>
              <li><span>Deep Learning</span> (NLP, CNN)</li>
              <li><span>Time Series Forecasting</span></li>
              <li><span>TensorFlow & PyTorch</span></li>
              <li><span>Scikit-Learn</span></li>
            </ul>
          </div>
          <div className="skill-category glass-card">
            <div className="skill-icon"><i className="fas fa-robot"></i></div>
            <h3>Generative & Agentic AI</h3>
            <ul className="skill-list">
              <li><span>Gen AI</span></li>
              <li><span>RAG</span> (Retrieval-Augmented Gen)</li>
              <li><span>Agentic AI Systems</span></li>
              <li><span>LLM Fine-Tuning</span></li>
              <li><span>Prompt Engineering</span></li>
            </ul>
          </div>
          <div className="skill-category glass-card">
            <div className="skill-icon"><i className="fas fa-tools"></i></div>
            <h3>Tools & Soft Skills</h3>
            <ul className="skill-list">
              <li><span>Tools:</span> Power BI, Excel, Jupyter, Git, GitHub</li>
              <li><span>Languages:</span> English, Kannada, Hindi, Telugu</li>
              <li><span>Soft Skills:</span> Problem Solving, Critical Thinking</li>
              <li><span>Soft Skills:</span> Adaptability, Teamwork</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container reveal-on-scroll">
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <div className="projects-grid">
          {[
            { title: "Game Winner Prediction", desc: "Analyzed in-game player statistics from PUBG matches to build a regression model predicting a player's win probability and identifying key factors influencing match outcomes.", tags: ["Linear Regression", "XGBRegressor"] },
            { title: "Movie Recommendation System", desc: "Constructed an advanced recommendation engine combining Semantic Web components (Knowledge Graphs) and Machine Learning techniques to predict and recommend the best movies.", tags: ["Knowledge Graph", "Network Analysis", "Cosine Similarity"] },
            { title: "Handwritten Digits Recognition", desc: "Developed a deeply structured Convolutional Neural Network (CNN) for handwritten digit recognition on the MNIST dataset, achieving ~99% accuracy, demonstrating power in image classification.", tags: ["CNN", "MLP", "Data Pre-processing"] },
            { title: "Walk Run Classification", desc: "System distinguishing between walking & running from motion sensor data. The high-performing real-time model is deployable in fitness trackers or mobile activity applications.", tags: ["EDA", "Real-Time Prediction", "Feature Importance"] },
            { title: "Rice Leaf Disease Detection", desc: "Classification of crop diseases using deep learning. Utilized MobileNetV2 with transfer learning and extensive data augmentation for a lightweight, robust, and highly accurate early detection model.", tags: ["MobileNetV2", "Transfer Learning", "Data Augmentation"] },
            { title: "Telecom Customer Churn Prediction", desc: "Analyzed customer behavior datasets to identify churn factors, predicting risk scores and classifying customers. The goal is supporting targeted marketing campaigns to dramatically improve retention.", tags: ["SQL", "Model Building", "Targeted Marketing"] }
          ].map((project, idx) => (
            <div className="project-card glass-card" key={idx}>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="tech-stack">
                  {project.tags.map((tag, tIdx) => (
                    <span className="tech-tag" key={tIdx}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href="#" className="project-link" title="GitHub / Live Link"><i className="fas fa-external-link-alt"></i></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="container reveal-on-scroll">
        <h2 className="section-title">Timeline <span>& Journey</span></h2>
        <div className="timeline-container">
          <div className="timeline-column glass-card">
            <h3 className="timeline-title"><i className="fas fa-briefcase"></i> Experience</h3>
            <div className="timeline-item">
              <div className="item-date">Mar 2025 – Nov 2025</div>
              <div className="item-role">Data Science Consultant, Intern</div>
              <div className="item-org">Rubixe - AI Solutions</div>
              <ul className="item-desc">
                <li>Collaborated with team members to understand client requirements and business challenges.</li>
                <li>Worked on a client project utilizing Machine Learning algorithms (Decision Tree, XGBoost, Random Forest) achieving <strong>95% test accuracy</strong>.</li>
                <li>Constructed predictive models including Logistic Regression & Multiple Linear Regression, achieving an <strong>85% accuracy rate</strong> in attributing marketing revenue and conversions.</li>
                <li>Played a key role in ensuring timely submission and delivery of AI models.</li>
              </ul>
            </div>
          </div>

          <div className="timeline-column glass-card">
            <h3 className="timeline-title"><i className="fas fa-graduation-cap"></i> Education</h3>
            <div className="timeline-item">
              <div className="item-date">2022 – 2024</div>
              <div className="item-role">Master's in Computer Applications (MCA)</div>
              <div className="item-org">Bangalore Institute of Technology (VTU)</div>
              <ul className="item-desc">
                <li>Graduated with an outstanding <strong>CGPA of 9.13</strong>.</li>
              </ul>
            </div>
            <div className="timeline-item">
              <div className="item-date">2019 – 2022</div>
              <div className="item-role">Bachelor's in Computer Applications (BCA)</div>
              <div className="item-org">SEA College of Science, Commerce, and Art's (BNU)</div>
              <ul className="item-desc">
                <li>Graduated with an excellent <strong>CGPA of 9.01</strong>.</li>
              </ul>
            </div>
            
            {/* Integrated Extracted Component */}
            <CertificationSection />
          </div>
        </div>
      </section>

      {/* Contact Section Component */}
      <Contact />

      <footer>
        <p>&copy; 2026 Venu V. Designed & Developed for Data Science & AI.</p>
      </footer>
    </>
  );
}

export default App;
