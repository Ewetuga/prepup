import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import QuestionCard from '../components/QuestionCard';
import Loading from '../components/loading';

const Practise = () => {
  const { subject } = useParams();
  const navigate = useNavigate();
  
  // Create a ref for the top of the page
  const topRef = useRef(null);
  
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [weakTopics, setWeakTopics] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState([]);
  
  // New state for timer and random questions
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [timerActive, setTimerActive] = useState(true);

  // Timer effect - FIXED: handleTimeUp moved inside useEffect
  useEffect(() => {
    const handleTimeUp = () => {
      setTimerActive(false);
      // Navigate to results with current progress
      navigate('/results', {
        state: {
          score,
          total: filteredQuestions.length,
          weakTopics,
          answers,
          questions: filteredQuestions,
          timeUp: true
        }
      });
    };

    let timer;
    if (timerActive && timeLeft > 0 && filteredQuestions.length > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Time's up - auto submit
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [timerActive, timeLeft, filteredQuestions.length, score, weakTopics, answers, filteredQuestions, navigate]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Modified useEffect to select 30 random questions
  useEffect(() => {
    if (!subject) {
      setLoading(false);
      return;
    }

    // Filter questions by subject and exclude essay questions (where options is null)
    const filtered = questions.filter(q => 
      q.subject.toLowerCase() === subject.toLowerCase() && 
      q.options !== null && 
      typeof q.options === 'object'
    );
    
    // Shuffle and take 30 random questions (or all if less than 30)
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    const random30 = shuffled.slice(0, Math.min(30, shuffled.length));
    
    setFilteredQuestions(random30);
    setLoading(false);
  }, [subject]);

  // Scroll to top function
  const scrollToTop = () => {
    // Smooth scroll to the top of the page
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    // Alternative: scroll to the top ref if you prefer
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentQuestion = filteredQuestions[currentIndex];
  const progress = filteredQuestions.length > 0 ? ((currentIndex + 1) / filteredQuestions.length) * 100 : 0;

  const handleAnswerSelect = (answerKey) => {
    if (!currentQuestion || !timerActive) return; // Prevent answering if timer is not active
    const isCorrect = answerKey === currentQuestion.correct_answer;
    
    setSelectedAnswer(answerKey);
    setShowExplanation(true);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    } else {
      // Track weak topics
      setWeakTopics(prev => ({
        ...prev,
        [currentQuestion.topic]: (prev[currentQuestion.topic] || 0) + 1
      }));
    }

    // Save answer
    setAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      selected: answerKey,
      correct: isCorrect
    }]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < filteredQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      // Scroll to top when moving to next question
      scrollToTop();
    } else {
      // Navigate to results
      setTimerActive(false);
      navigate('/results', {
        state: {
          score,
          total: filteredQuestions.length,
          weakTopics,
          answers,
          questions: filteredQuestions
        }
      });
    }
  };

  // New function to handle cancel/stop
  const handleCancel = () => {
    // Stop the timer
    setTimerActive(false);
    
    // Show confirmation dialog
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel? Your progress will be lost.'
    );
    
    if (confirmCancel) {
      // Navigate back to home page
      navigate('/');
    } else {
      // Resume timer if user cancels the confirmation
      setTimerActive(true);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <Loading />
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div style={styles.container}>
        <div style={styles.errorCard}>
          <h2>No questions found for {subject}</h2>
          <button style={styles.backButton} onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Hidden div for scrolling reference */}
      <div ref={topRef} />
      
      <div style={styles.wrapper}>
        {/* Timer and Cancel Button Container */}
        <div style={styles.topBar}>
          <div style={styles.timerContainer}>
            <div style={{
              ...styles.timer,
              color: timeLeft < 300 ? '#dc3545' : '#333',
              borderColor: timeLeft < 300 ? '#dc3545' : '#ddd'
            }}>
              <span style={styles.timerIcon}>⏱️</span>
              <span>{formatTime(timeLeft)}</span>
            </div>
            <div style={styles.questionInfo}>
              <span>{filteredQuestions.length} random questions</span>
            </div>
          </div>
          
          {/* Cancel Button */}
          <button 
            style={styles.cancelButton} 
            onClick={handleCancel}
            title="Cancel practice session"
          >
            <span style={styles.cancelIcon}>✕</span>
            <span>Cancel</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div style={{...styles.progressFill, width: `${progress}%`}} />
          </div>
          <div style={styles.stats}>
            <span>Question {currentIndex + 1} of {filteredQuestions.length}</span>
            <span style={styles.score}>Score: {score}</span>
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          showExplanation={showExplanation}
        />

        {/* Next Button */}
        {showExplanation && (
          <button style={styles.nextButton} onClick={handleNext}>
            {currentIndex + 1 === filteredQuestions.length ? 'See Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
};

// Updated styles with cancel button
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px'
  },
  wrapper: {
    maxWidth: '700px',
    margin: '0 auto',
    padding: '20px'
  },
  // New top bar for timer and cancel button
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    gap: '10px'
  },
  timerContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    flex: 1
  },
  timer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#ddd',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    fontFamily: 'monospace'
  },
  timerIcon: {
    fontSize: '20px'
  },
  questionInfo: {
    fontSize: '14px',
    color: '#666',
    backgroundColor: '#f0f0f0',
    padding: '6px 12px',
    borderRadius: '20px'
  },
  // Cancel button styles
  cancelButton: {
    display: 'flex',
    flexDirection:'column',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'background-color 0.2s, transform 0.1s',
    whiteSpace: 'nowrap',
    ':hover': {
      backgroundColor: '#c82333'
    },
    ':active': {
      transform: 'scale(0.98)'
    }
  },
  cancelIcon: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  progressContainer: {
    marginBottom: '30px'
  },
  progressBar: {
    height: '10px',
    backgroundColor: '#e9ecef',
    borderRadius: '5px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#28a745',
    transition: 'width 0.3s ease'
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#666',
    fontSize: '14px'
  },
  score: {
    fontWeight: 'bold',
    color: '#28a745'
  },
  nextButton: {
    marginTop: '20px',
    padding: '15px 30px',
    fontSize: '16px',
    fontWeight: 'bold',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    transition: 'backgroundColor 0.2s',
    ':hover': {
      backgroundColor: '#0056b3'
    }
  },
  errorCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  backButton: {
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
};

export default Practise;