import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../Home.css';

const Quiz = () => {
    const navigate = useNavigate();
     const [selectedSubject, setSelectedSubject] = useState('');

const subjects = ['Mathematics', 'English'];
 const handleStartPractice = () => {
    if (selectedSubject) {
      navigate(`/practise/${selectedSubject}`);
    }
  };

     return(
        <>
  <header className="signin-header">
        <nav className="signin-navbar">
          <div className="signin-logo">
            <Link to="/">
              <span className="logo-icon">📚</span>
              <span className="logo-text">PrepUp</span>
              <p><span className="cancel-icon">&times;</span></p>
            </Link>
          </div>
          <ul className="nav-menu">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/signup" className="nav-link">Sign Up</Link></li>
          </ul>
        </nav>
      </header>

<div style={styles.container}>
          <div style={styles.card}>
            <h1 style={styles.title}>Quiz Practice</h1>
            <p style={styles.subtitle}>Select a subject to start practicing</p>
            
            <div style={styles.subjects}>
              {subjects.map(subject => (
                <button
                  key={subject}
                  style={{
                    ...styles.subjectButton,
                    ...(selectedSubject === subject ? styles.selectedSubject : {})
                  }}
                  onClick={() => setSelectedSubject(subject)}
                >
                  {subject}
                </button>
              ))}
            </div>

            <button
              style={{
                ...styles.startButton,
                ...(!selectedSubject && styles.disabledButton)
              }}
              onClick={handleStartPractice}
              disabled={!selectedSubject}
            >
              Start Practice
            </button>
          </div>
        </div>
        </>);}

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

        export default Quiz;