import React, { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home'); // Track active link
  
  const subjects = ['Mathematics', 'English'];

  const handleStartPractice = () => {
    if (selectedSubject) {
      navigate(`/practise/${selectedSubject}`);
    }
  };

  // Scroll to top when component mounts
useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}, []);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
    closeMenu();
  };

  return (
    <div className="home-wrapper">
      {/* Header with Navbar */}
      <header className="header">
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">PrepUp</span>
          </div>
          
          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <span className="menu-icon">☰</span>
          </button>

          {/* Navigation Menu - conditionally show based on menuOpen */}
          <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activeLink === 'home' ? 'active' : ''}`}
                onClick={() => handleLinkClick('home')}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className={`nav-link ${activeLink === 'about' ? 'active' : ''}`}
                onClick={() => handleLinkClick('about')}
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`}
                onClick={() => handleLinkClick('contact')}
              >
                Contact
              </a>
            </li>
            <li>
              <Link 
                to="/login" 
                className={`nav-link ${activeLink === 'login' ? 'active' : ''}`}
                onClick={() => handleLinkClick('login')}
              >
                Login
              </Link>
            </li>
            <li>
              <Link 
                to="/signup" 
                className={`nav-link ${activeLink === 'signup' ? 'active' : ''}`}
                onClick={() => handleLinkClick('signup')}
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* About Us Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About PrepUp</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Your Partner in Academic Excellence</h3>
              <p>
                PrepUp was founded with a simple mission: to make quality education 
                accessible to everyone. We believe that learning should be engaging, interactive, 
                and tailored to each student's unique needs.
              </p>
              <p>
                Our platform combines cutting-edge technology with proven educational methodologies 
                to create an immersive learning experience. Whether you're mastering mathematics 
                or perfecting your English grammar, PrepUp provides the tools you need to succeed.
              </p>
              <div className="stats-container">
                <div className="stat-item">
                  <span className="stat-number">150+</span>
                  <span className="stat-label">Practice Questions</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">2</span>
                  <span className="stat-label">Core Subjects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Free Access</span>
                </div>

                <div className="button-container">
                  <button className="btn-signup">
                    <Link to="/signup" className="part">Sign Up</Link>
                  </button>
                  <button className="btn-login">
                    <Link to="/login" className="part">Log In</Link>
                  </button>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="https://i.pinimg.com/736x/94/e3/64/94e364b91bd181ef37b3774536ca3f5a.jpg" 
                alt="Students learning together"
                className="about-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Our Mission Icon" />
              </div>
              <h3>Our Mission</h3>
              <p>
                To empower learners worldwide with interactive, personalized, 
                and accessible educational tools that make learning enjoyable and effective.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">
                <img src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="mission-image"/>
              </div>
              <h3>Our Vision</h3>
              <p>
                A world where quality education is accessible to everyone, 
                anywhere, anytime - breaking down barriers to learning success.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">
                <img src="https://images.unsplash.com/photo-1604367233958-8d0bf1de3c1b?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="mission-image"></img>
              </div>
              <h3>Our Values</h3>
              <p>
                Innovation, Accessibility, Excellence, and Student-Centric Design 
                guide everything we do at PrepUp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-image">
                <img 
                  src="https://i.pinimg.com/736x/24/ff/cf/24ffcfb1e082b236f6898007351d7f76.jpg" 
                  alt="customer-service"
                />
              </div>
              <h3>Elegant customer service team</h3>
              <p className="team-role">Customer Support</p>
              <p className="team-bio">Our dedicated team of customer support experts is here to assist you with any questions or concerns you may have.</p>
            </div>
            <div className="team-card">
              <div className="team-image">
                <img 
                  src="https://i.pinimg.com/736x/e1/d0/af/e1d0af0a4ffdcc16be8335da31f25514.jpg" 
                  alt="Support Team"
                />
              </div>
              <h3>Support Team</h3>
              <p className="team-role">Support Team</p>
              <p className="team-bio">We have a team of experienced developers who are passionate about creating learning tools</p>
            </div>
            <div className="team-card">
              <div className="team-image">
                <img 
                  src="https://i.pinimg.com/1200x/32/4b/06/324b0660182b40af8068a2748a91a70c.jpg" 
                  alt="developer"
                />
              </div>
              <h3>Esteemed Developers</h3>
              <p className="team-role">Experienced Developers</p>
              <p className="team-bio">We have a team of experienced developers who are passionate about creating learning tools</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Users Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                PrepUp helped me improve my math grades significantly. The explanations are clear and the practice questions are perfect!
              </p>
              <div className="testimonial-author">
                <div className="author-image">👤</div>
                <div className="author-info">
                  <h4>Ayo Dainel</h4>
                  <p>High School Student</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                As a teacher, I recommend PrepUp to all my students. It's intuitive and covers all the key concepts effectively.
              </p>
              <div className="testimonial-author">
                <div className="author-image">👤</div>
                <div className="author-info">
                  <h4>Chinma Godwin</h4>
                  <p>Teacher</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                The weak topic tracking feature is brilliant! It helped me focus on areas where I needed the most practice.
              </p>
              <div className="testimonial-author">
                <div className="author-image">👤</div>
                <div className="author-info">
                  <h4>Emily Brown</h4>
                  <p>College Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content with Background Image */}
      <main className="main-content">
        <div className="hero-section">
          <div className="hero-overlay">
            <h1 className="hero-title">PREPUP</h1>
            <p className="hero-subtitle">Elevate Your Learning Journey</p>
          </div>
        </div>

        {/* Quiz Practice Section */}
       
      </main>

      {/* Footer */}
      <footer className="footer" id="contact">
        <p>&copy; <span>{new Date().getFullYear()}</span> PrepUp. All rights reserved.</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '20px'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center'
  },
  title: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '30px'
  },
  subjects: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '15px',
    marginBottom: '30px'
  },
  subjectButton: {
    padding: '15px',
    fontSize: '16px',
    backgroundColor: '#f8f9fa',
    border: '2px solid #e9ecef',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: '#495057'
  },
  selectedSubject: {
    backgroundColor: '#007bff',
    borderColor: '#0056b3',
    color: 'white'
  },
  startButton: {
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    backgroundColor: '#1a5a7f',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    width: '100%'
  },
  disabledButton: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed',
    opacity: '0.65'
  }
};

export default Home;