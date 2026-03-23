import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Daily Entry', path: '/daily-entry' },
    { label: 'Analysis', path: '/analysis' },
  ];

  return (
    <AppBar
      position="static"
      sx={{
        background: 'white',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        padding: '4px 2vw',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>

        {/* shop name on the left */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: '#6D74F7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '1rem' }}>
              SV
            </Typography>
          </Box>
          <Typography
            sx={{
              color: '#2d2d2d',
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: '1.2rem',
              letterSpacing: '0.02em',
            }}
          >
            SV Juice Center
          </Typography>
        </Box>

        {/* nav links on the right */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Button
                key={item.label}
                onClick={() => navigate(item.path)}
                sx={{
                  textTransform: 'none',
                  borderRadius: '10px',
                  padding: '6px 18px',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'white' : '#555',
                  background: isActive ? '#6D74F7' : 'transparent',
                  '&:hover': {
                    background: isActive ? '#5a61e0' : '#f0f0ff',
                    color: isActive ? 'white' : '#6D74F7',
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

      </Toolbar>
    </AppBar>
  );
}