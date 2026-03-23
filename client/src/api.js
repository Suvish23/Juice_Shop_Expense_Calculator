import axios from 'axios';

// base URL for all API calls
// change this to your deployed URL later when hosting
const API = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// save daily entry
export const saveDailyEntry = (data) => API.post('/daily-entry', data);

// get today's entry to pre-fill the form
export const getTodayEntry = () => API.get('/daily-entry/today');

// get monthly summary for analysis page
export const getMonthlySummary = (month, year) =>
  API.get(`/analysis/monthly?month=${month}&year=${year}`);

export const getTodaySummary = () => API.get('/summary/today');