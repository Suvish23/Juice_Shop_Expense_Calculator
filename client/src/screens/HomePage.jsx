import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import Header from '../components/Header';
import fruits from '../Images/fruits.jpg';
import { getTodaySummary } from '../api.js';

function HomePage() {
  const [summary, setSummary] = useState({
    total_revenue: 0,
    total_expenses: 0,
    profit: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await getTodaySummary();
        setSummary(res.data);
      } catch (err) {
        // no entry today yet — keep zeros
      }
    };

    fetchSummary();
  }, []);

  return (
    <Grid sx={{ minHeight: '100vh', background: '#f9f5f0' }}>
      <Header />

      {/* hero card */}
      <Grid
        container
        justifyContent="center"
        alignItems="center"
        sx={{ padding: '4vh 4vw' }}
      >
        <Box
          sx={{
            width: '80vw',
            height: '65vh',
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            background: `url(${fruits}) no-repeat center center/cover`,
          }}
        >
          {/* dark overlay */}
          <Box sx={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.65))',
          }} />

          {/* centered text */}
          <Box sx={{
            position: 'relative', zIndex: 1, height: '100%',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            textAlign: 'center', padding: '40px',
          }}>
            <Typography variant="h2" sx={{
              color: 'white', fontFamily: 'Georgia, serif',
              fontWeight: 700, textShadow: '0 2px 12px rgba(0,0,0,0.5)',
              marginBottom: '12px',
            }}>
              SV Juice Center
            </Typography>
            <Typography sx={{
              color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem',
              fontFamily: 'Georgia, serif', letterSpacing: '0.05em',
            }}>
              Fresh juices, managed smartly
            </Typography>
          </Box>
        </Box>
      </Grid>

      {/* live stats row */}
      <Grid container justifyContent="center" gap={3} sx={{ padding: '0 4vw 4vh' }}>
        {[
          { label: "Today's Revenue", value: `₹${Math.round(summary.total_revenue).toLocaleString()}`, color: '#6D74F7' },
          { label: "Today's Expenses", value: `₹${Math.round(summary.total_expenses).toLocaleString()}`, color: '#F7A74A' },
          { label: "Today's Profit", value: `₹${Math.round(summary.profit).toLocaleString()}`, color: summary.profit >= 0 ? '#4CAF50' : '#e53935' },
        ].map((stat) => (
          <Box key={stat.label} sx={{
            background: 'white', borderRadius: '16px',
            padding: '20px 32px', textAlign: 'center',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            minWidth: '180px', flex: 1, maxWidth: '220px',
          }}>
            <Typography sx={{ fontSize: '1.8rem', fontWeight: 700, color: stat.color }}>
              {stat.value}
            </Typography>
            <Typography sx={{ fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Grid>
    </Grid>
  );
}

export default HomePage;