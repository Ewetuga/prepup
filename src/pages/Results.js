import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total, weakTopics, answers, questions } = location.state || {};

  if (!location.state) {
    navigate('/');
    return null;
  }

  const percentage = Math.round((score / total) * 100);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Quiz Complete! </h1>
        
        <div style={styles.scoreCard}>
          <div style={styles.scoreCircle}>
            <span style={styles.scoreNumber}>{score}</span>
            <span style={styles.scoreTotal}>/{total}</span>
          </div>
          <div style={styles.percentage}>{percentage}%</div>
        </div>

        {Object.keys(weakTopics).length > 0 && (
          <div style={styles.weakTopics}>
            <h3 style={styles.sectionTitle}>Topics to Review:</h3>
            {Object.entries(weakTopics).map(([topic, count]) => (
              <div key={topic} style={styles.topicItem}>
                <span>{topic}</span>
                <span style={styles.topicCount}>{count} incorrect</span>
              </div>
            ))}
          </div>
        )}

        <div style={styles.reviewSection}>
          <h3 style={styles.sectionTitle}>Review Questions:</h3>
          {questions.map((question, index) => {
            const answer = answers.find(a => a.questionId === question.id);
            return (
              <div key={question.id} style={styles.reviewItem}>
                <p style={styles.reviewQuestion}>
                  <strong>Q{index + 1}:</strong> {question.question_text}
                </p>
                <p style={{
                  ...styles.reviewAnswer,
                  color: answer.correct ? '#28a745' : '#dc3545'
                }}>
                  Your answer: {question.options[answer.selected]} 
                  {!answer.correct && ` (Correct: ${question.options[question.correct_answer]})`}
                </p>
              </div>
            );
          })}
        </div>

        <div style={styles.buttons}>
          <button style={styles.retryButton} onClick={() => navigate('/')}>
            Practice Again
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px'
  },
  card: {
    maxWidth: '800px',
    margin: '40px auto',
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
  scoreCard: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  scoreCircle: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 15px',
    border: '4px solid #28a745'
  },
  scoreNumber: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#28a745'
  },
  scoreTotal: {
    fontSize: '24px',
    color: '#666',
    marginLeft: '5px'
  },
  percentage: {
    fontSize: '24px',
    color: '#28a745',
    fontWeight: 'bold'
  },
  weakTopics: {
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#fff3cd',
    borderRadius: '8px'
  },
  sectionTitle: {
    color: '#856404',
    marginBottom: '15px'
  },
  topicItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ffeeba'
  },
  topicCount: {
    color: '#856404',
    fontWeight: 'bold'
  },
  reviewSection: {
    marginBottom: '30px'
  },
  reviewItem: {
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    marginBottom: '10px'
  },
  reviewQuestion: {
    marginBottom: '5px',
    color: '#333'
  },
  reviewAnswer: {
    fontWeight: '500'
  },
  buttons: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center'
  },
  retryButton: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  }
};

export default Results;