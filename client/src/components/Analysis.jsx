import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Header from '../components/Header';
import { getMonthlySummary } from '../api';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

// dummy data — will be replaced with real API data later
const DUMMY_DAILY = [
  { day: 'Mar 1', revenue: 1200, expenses: 400 },
  { day: 'Mar 2', revenue: 1800, expenses: 500 },
  { day: 'Mar 3', revenue: 900, expenses: 350 },
  { day: 'Mar 4', revenue: 2100, expenses: 600 },
  { day: 'Mar 5', revenue: 1500, expenses: 450 },
  { day: 'Mar 6', revenue: 1700, expenses: 520 },
  { day: 'Mar 7', revenue: 2200, expenses: 700 },
  { day: 'Mar 8', revenue: 1300, expenses: 400 },
  { day: 'Mar 9', revenue: 1900, expenses: 550 },
  { day: 'Mar 10', revenue: 2400, expenses: 800 },
];

const DUMMY_PROFIT = DUMMY_DAILY.map(d => ({
  day: d.day,
  profit: d.revenue - d.expenses,
}));

const MONTHS = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'
];

function Analysis() {
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const MONTHS = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  // fetch data whenever selected month changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await getMonthlySummary(selectedMonth, currentYear);
        setData(res.data);
      } catch (err) {
        setError('Could not load data for this month.');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedMonth]);

  // format data for charts — show day number instead of full date
  const chartData = data.map(d => ({
    day: `${new Date(d.date).getDate()}`,
    revenue: d.total_revenue,
    expenses: d.total_expenses,
    profit: d.profit,
  }));

  // summary calculations from real data
  const totalRevenue = data.reduce((s, d) => s + d.total_revenue, 0);
  const totalExpenses = data.reduce((s, d) => s + d.total_expenses, 0);
  const totalProfit = totalRevenue - totalExpenses;
  const bestDay = data.length > 0
    ? data.reduce((best, d) => d.total_revenue > best.total_revenue ? d : best, data[0])
    : null;

  return (
    <Box sx={{ minHeight: '100vh', background: '#f9f5f0' }}>
      <Header />

      <Box sx={{ padding: '4vh 4vw', maxWidth: '860px', margin: '0 auto' }}>

        {/* page title */}
        <Typography sx={{
          fontFamily: 'Georgia, serif', fontSize: '1.6rem',
          fontWeight: 700, color: '#2d2d2d', marginBottom: '4px'
        }}>
          Analysis
        </Typography>
        <Typography sx={{ color: '#888', fontSize: '0.9rem', marginBottom: '24px' }}>
          {currentYear} monthly overview
        </Typography>

        {/* month selector */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', marginBottom: '28px' }}>
          {MONTHS.map((month, index) => (
            <Button
              key={month}
              onClick={() => setSelectedMonth(index + 1)}
              sx={{
                textTransform: 'none',
                borderRadius: '20px',
                padding: '4px 16px',
                fontSize: '0.85rem',
                background: selectedMonth === index + 1 ? '#6D74F7' : 'white',
                color: selectedMonth === index + 1 ? 'white' : '#888',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                '&:hover': {
                  background: selectedMonth === index + 1 ? '#5a61e0' : '#f0f0ff',
                  color: selectedMonth === index + 1 ? 'white' : '#6D74F7',
                }
              }}
            >
              {month}
            </Button>
          ))}
        </Box>

        {/* loading spinner */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
            <CircularProgress sx={{ color: '#6D74F7' }} />
          </Box>
        )}

        {/* error message */}
        {error && (
          <Typography sx={{ color: '#e53935', textAlign: 'center', padding: '40px 0' }}>
            {error}
          </Typography>
        )}

        {/* no data message */}
        {!loading && !error && data.length === 0 && (
          <Box sx={{
            background: 'white', borderRadius: '16px', padding: '48px',
            textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
          }}>
            <Typography sx={{ color: '#888', fontSize: '1rem' }}>
              No entries found for {MONTHS[selectedMonth - 1]}.
            </Typography>
            <Typography sx={{ color: '#bbb', fontSize: '0.85rem', marginTop: '8px' }}>
              Add daily entries first to see analysis here.
            </Typography>
          </Box>
        )}

        {/* show charts only when data exists */}
        {!loading && !error && data.length > 0 && (
          <>
            {/* summary cards */}
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 2, marginBottom: '24px'
            }}>
              {[
                { label: 'Total Revenue', value: `₹${Math.round(totalRevenue).toLocaleString()}`, color: '#6D74F7' },
                { label: 'Total Expenses', value: `₹${Math.round(totalExpenses).toLocaleString()}`, color: '#F7A74A' },
                { label: 'Net Profit', value: `₹${Math.round(totalProfit).toLocaleString()}`, color: '#4CAF50' },
                {
                  label: 'Best Day',
                  value: bestDay ? `${new Date(bestDay.date).getDate()} ${MONTHS[selectedMonth - 1]}` : '-',
                  color: '#2d2d2d'
                },
              ].map(card => (
                <Paper key={card.label} elevation={0} sx={{
                  borderRadius: '14px', padding: '18px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  background: 'white', textAlign: 'center'
                }}>
                  <Typography sx={{ fontSize: '1.4rem', fontWeight: 700, color: card.color }}>
                    {card.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>
                    {card.label}
                  </Typography>
                </Paper>
              ))}
            </Box>

            {/* bar chart — revenue vs expenses */}
            <Paper elevation={0} sx={{
              borderRadius: '16px', padding: '24px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              background: 'white', marginBottom: '20px'
            }}>
              <Typography sx={{
                fontWeight: 600, color: '#2d2d2d',
                fontSize: '1rem', marginBottom: '20px'
              }}>
                Daily revenue vs expenses — {MONTHS[selectedMonth - 1]}
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#888' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#888' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${v}`}
                  />
                  <Tooltip
                    formatter={(value) => `₹${Math.round(value)}`}
                    contentStyle={{
                      borderRadius: '10px', border: 'none',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      fontSize: '13px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '12px' }} />
                  <Bar dataKey="revenue" name="Revenue" fill="#6D74F7" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" name="Expenses" fill="#F7A74A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Paper>

            {/* line chart — profit trend */}
            <Paper elevation={0} sx={{
              borderRadius: '16px', padding: '24px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              background: 'white', marginBottom: '28px'
            }}>
              <Typography sx={{
                fontWeight: 600, color: '#2d2d2d',
                fontSize: '1rem', marginBottom: '20px'
              }}>
                Profit trend — {MONTHS[selectedMonth - 1]}
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#888' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#888' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${v}`}
                  />
                  <Tooltip
                    formatter={(value) => `₹${Math.round(value)}`}
                    contentStyle={{
                      borderRadius: '10px', border: 'none',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      fontSize: '13px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    name="Profit"
                    stroke="#4CAF50"
                    strokeWidth={2.5}
                    dot={{ fill: '#4CAF50', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </>
        )}

      </Box>
    </Box>
  );
}

export default Analysis;