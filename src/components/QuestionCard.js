import React from 'react';

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, showExplanation, isCorrect }) => {
  const getOptionStyle = (key) => {
    if (!selectedAnswer) return styles.option;
    if (key === question.correct_answer) return { ...styles.option, ...styles.correctOption };
    if (key === selectedAnswer && key !== question.correct_answer) {
      return { ...styles.option, ...styles.wrongOption };
    }
    return { ...styles.option, ...styles.disabledOption };
  };

  // Check if the question has options (multiple choice) or not (essay)
  const isMultipleChoice = question.options && typeof question.options === 'object' && Object.keys(question.options).length > 0;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.topic}>{question.topic}</span>
        <span style={styles.questionNumber}>Question {question.id}</span>
      </div>
      
      <h3 style={styles.question}>{question.question_text}</h3>
      
      {isMultipleChoice ? (
        // Multiple Choice Questions
        <div style={styles.options}>
          {Object.entries(question.options).map(([key, value]) => (
            <button
              key={key}
              style={getOptionStyle(key)}
              onClick={() => !selectedAnswer && onAnswerSelect(key)}
              disabled={selectedAnswer !== null}
            >
              <span style={styles.optionKey}>{key}.</span> {value}
            </button>
          ))}
        </div>
      ) : (
        // Essay Questions
        <div style={styles.essayContainer}>
          <textarea
            style={styles.essayInput}
            placeholder="Type your answer here..."
            rows={6}
            disabled={selectedAnswer !== null}
            onChange={(e) => console.log('Essay answer:', e.target.value)}
          />
          {!selectedAnswer && (
            <button 
              style={styles.submitEssayBtn}
              onClick={() => onAnswerSelect('essay')}
            >
              Submit Essay
            </button>
          )}
          {selectedAnswer && (
            <div style={styles.essaySubmitted}>
              <p style={styles.essaySubmittedText}>✓ Essay submitted</p>
            </div>
          )}
        </div>
      )}

      {showExplanation && (
        <div style={styles.explanation}>
          <h4 style={styles.explanationTitle}>Explanation:</h4>
          <p style={styles.explanationText}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #f0f0f0'
  },
  topic: {
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500'
  },
  questionNumber: {
    color: '#666',
    fontSize: '14px'
  },
  question: {
    fontSize: '20px',
    color: '#333',
    marginBottom: '24px',
    lineHeight: '1.5'
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px'
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    width: '100%',
    textAlign: 'left',
    ':hover': {
      backgroundColor: '#e9ecef'
    }
  },
  correctOption: {
    backgroundColor: '#d4edda',
    border: '2px solid #28a745',
    color: '#155724'
  },
  wrongOption: {
    backgroundColor: '#f8d7da',
    border: '2px solid #dc3545',
    color: '#721c24'
  },
  disabledOption: {
    opacity: '0.7',
    cursor: 'not-allowed'
  },
  optionKey: {
    fontWeight: 'bold',
    marginRight: '12px',
    minWidth: '24px'
  },
  // Essay question styles
  essayContainer: {
    marginBottom: '24px'
  },
  essayInput: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: 'inherit',
    resize: 'vertical',
    marginBottom: '12px',
    ':focus': {
      outline: 'none',
      borderColor: '#1976d2'
    },
    ':disabled': {
      backgroundColor: '#f8f9fa',
      opacity: '0.7',
      cursor: 'not-allowed'
    }
  },
  submitEssayBtn: {
    padding: '12px 24px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#218838'
    }
  },
  essaySubmitted: {
    padding: '12px',
    backgroundColor: '#d4edda',
    border: '2px solid #28a745',
    borderRadius: '8px',
    textAlign: 'center'
  },
  essaySubmittedText: {
    color: '#155724',
    fontSize: '16px',
    fontWeight: '600',
    margin: 0
  },
  explanation: {
    marginTop: '20px',
    padding: '16px',
    backgroundColor: '#fff3cd',
    border: '1px solid #ffeeba',
    borderRadius: '8px'
  },
  explanationTitle: {
    color: '#856404',
    marginBottom: '8px',
    fontSize: '16px'
  },
  explanationText: {
    color: '#856404',
    lineHeight: '1.5',
    margin: 0
  }
};

export default QuestionCard;