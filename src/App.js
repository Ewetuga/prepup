import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Practise from './pages/Practise';
import Results from './pages/Results';
import SignUp from './pages/SignUp'; 
import SignIn from './pages/SignIn'; 
import Quiz from './pages/quiz';

function App() {
  return (
    <Router>
      <div style={styles.app}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practise/:subject" element={<Practise />} />
          <Route path="/results" element={<Results />} />
          <Route path="/signup" element={<SignUp />} /> 
          <Route path="/login" element={<SignIn />} />
          <Route path="/quiz" element={<Quiz />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  app: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif'
  }
};

export default App;