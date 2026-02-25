import axios from 'axios';

const API_BASE = 'http://localhost:8000/api'; // Laravel backend

export const fetchSubjects = async () => {
  const res = await axios.get(`${API_BASE}/subjects`);
  return res.data;
};

export const fetchQuestions = async (subjectId, topicId) => {
  const res = await axios.get(`${API_BASE}/questions?subject=${subjectId}&topic=${topicId}`);
  return res.data;
};