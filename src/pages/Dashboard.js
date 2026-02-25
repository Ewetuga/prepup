import React from 'react';

const Dashboard = ({ results }) => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Performance Dashboard</h2>
      <p>Total Questions Attempted: {results?.total || 0}</p>
      <p>Correct Answers: {results?.correct || 0}</p>
      <p>Weak Topics: {results?.weakTopics?.join(', ') || 'N/A'}</p>
    </div>
  );
};

export default Dashboard;