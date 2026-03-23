import React, { useState, useEffect } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import Header from '../components/Header';
import { saveDailyEntry, getTodayEntry } from '../api';

const DEFAULT_JUICES = [
  { id: 1, name: 'Orange Juice', price: 50, sold: 0 },
  { id: 2, name: 'Apple Juice', price: 60, sold: 0 },
  { id: 3, name: 'Mango Juice', price: 70, sold: 0 },
  { id: 4, name: 'Pineapple Juice', price: 55, sold: 0 },
  { id: 5, name: 'Dry Fruit Juice', price: 80, sold: 0 },
  { id: 6, name: 'Butter Fruit Juice', price: 80, sold: 0 },
  { id: 7, name: 'Chikku Juice', price: 80, sold: 0 },
  { id: 8, name: 'Dates Juice', price: 80, sold: 0 },
  { id: 9, name: 'Oreo Juice', price: 80, sold: 0 },
];

const DEFAULT_EXPENSES = [
  { id: 1, label: '', amount: '' },
];

function DailyEntry() {
  const [juices, setJuices] = useState(DEFAULT_JUICES);
  const [expenses, setExpenses] = useState(DEFAULT_EXPENSES);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
  const loadTodayEntry = async () => {
    try {
      const res = await getTodayEntry();
      const { juice_sales, expenses: savedExpenses } = res.data;

      // pre-fill juices if today's entry exists
      if (juice_sales.length > 0) {
        setJuices(prev => prev.map(j => {
          const saved = juice_sales.find(s => s.juice_name === j.name);
          return saved ? { ...j, sold: saved.quantity_sold } : j;
        }));
      }

      // pre-fill expenses
      if (savedExpenses.length > 0) {
        setExpenses(savedExpenses.map((e, i) => ({
          id: i + 1,
          label: e.label,
          amount: e.amount,
        })));
      }
    } catch (err) {
      // no entry for today yet — that's fine, just leave form empty
    }
  };

  loadTodayEntry();
}, [submitted]);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // juice handlers
  const increment = (id) => {
    setJuices(juices.map(j => j.id === id ? { ...j, sold: j.sold + 1 } : j));
  };

  const decrement = (id) => {
    setJuices(juices.map(j => j.id === id && j.sold > 0 ? { ...j, sold: j.sold - 1 } : j));
  };

  const handleSoldInput = (id, value) => {
    const num = parseInt(value) || 0;
    setJuices(juices.map(j => j.id === id ? { ...j, sold: num < 0 ? 0 : num } : j));
  };

  // expense handlers
  const handleExpenseChange = (id, field, value) => {
    setExpenses(expenses.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const addExpense = () => {
    setExpenses([...expenses, { id: Date.now(), label: '', amount: '' }]);
  };

  const removeExpense = (id) => {
    if (expenses.length > 1) {
      setExpenses(expenses.filter(e => e.id !== id));
    }
  };

  // calculations
  const totalRevenue = juices.reduce((sum, j) => sum + j.sold * j.price, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
  const profit = totalRevenue - totalExpenses;

  const handleSubmit = async () => {
  setLoading(true);
  setError(null);

  try {
    // build the data object to send to backend
    const data = {
      date: new Date().toISOString().split('T')[0],
      juice_sales: juices
        .filter(j => j.sold > 0)
        .map(j => ({
          juice_name: j.name,
          quantity_sold: j.sold,
          price_per_unit: j.price,
          subtotal: j.sold * j.price,
        })),
      expenses: expenses
        .filter(e => e.label && e.amount)
        .map(e => ({
          label: e.label,
          amount: parseFloat(e.amount),
        })),
    };

    await saveDailyEntry(data);
    setSubmitted(true);

  } catch (err) {
    setError('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const handleReset = () => {
  setSubmitted(false);
  // don't reset juices here — useEffect will pre-fill from database
};

  // success screen
  if (submitted) {
    return (
      <Box sx={{ minHeight: '100vh', background: '#f9f5f0' }}>
        <Header />
        <Box sx={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          minHeight: '80vh', gap: 2, padding: '4vh 4vw'
        }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 72, color: '#4CAF50' }} />
          <Typography sx={{
            fontFamily: 'Georgia, serif', fontSize: '1.8rem',
            fontWeight: 700, color: '#2d2d2d'
          }}>
            Day saved!
          </Typography>
          <Typography sx={{ color: '#888', fontSize: '0.9rem' }}>
            {today}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, marginTop: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { label: 'Revenue', value: `₹${totalRevenue}`, color: '#6D74F7' },
              { label: 'Expenses', value: `₹${Math.round(totalExpenses)}`, color: '#F7A74A' },
              { label: 'Profit', value: `₹${Math.round(profit)}`, color: profit >= 0 ? '#4CAF50' : '#e53935' },
            ].map(stat => (
              <Box key={stat.label} sx={{
                background: 'white', borderRadius: '16px',
                padding: '20px 32px', textAlign: 'center',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)', minWidth: '140px'
              }}>
                <Typography sx={{ fontSize: '1.6rem', fontWeight: 700, color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
          <Button
            onClick={handleReset}
            sx={{
              marginTop: 3, textTransform: 'none',
              borderRadius: '12px', padding: '10px 32px',
              background: '#6D74F7', color: 'white',
              '&:hover': { background: '#5a61e0' }
            }}
          >
            Start new entry
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', background: '#f9f5f0' }}>
      <Header />

      <Box sx={{ padding: '4vh 4vw',maxWidth: '860px', margin: '0 auto'}}>

        {/* page title */}
        <Typography sx={{
          fontFamily: 'Georgia, serif', fontSize: '1.6rem',
          fontWeight: 700, color: '#2d2d2d', marginBottom: '4px'
        }}>
          Daily Entry
        </Typography>
        <Typography sx={{ color: '#888', fontSize: '0.9rem', marginBottom: '28px' }}>
          {today}
        </Typography>

        {/* juices table */}
        <TableContainer component={Paper} sx={{
          borderRadius: '16px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          overflow: 'hidden', marginBottom: '20px'
        }}>
          <Table aria-label="daily entry table">
            <TableHead>
              <TableRow sx={{ background: '#6D74F7' }}>
                {['Juice', 'Price (₹)', 'Sold', 'Subtotal'].map((col) => (
                  <TableCell
                    key={col}
                    align={col === 'Juice' ? 'left' : 'center'}
                    sx={{ color: 'white', fontWeight: 600, fontSize: '0.9rem', borderBottom: 'none' }}
                  >
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {juices.map((juice, index) => (
                <TableRow
                  key={juice.id}
                  sx={{
                    background: index % 2 === 0 ? 'white' : '#fafafa',
                    '&:hover': { background: '#f0f0ff' },
                    transition: 'background 0.2s',
                  }}
                >
                  {/* name */}
                  <TableCell sx={{ fontWeight: 500, color: '#2d2d2d', fontSize: '0.95rem' }}>
                    {juice.name}
                  </TableCell>

                  {/* price */}
                  <TableCell align="center">
                    <Typography sx={{ color: '#4CAF50', fontWeight: 600 }}>
                      ₹{juice.price}
                    </Typography>
                  </TableCell>

                  {/* sold counter */}
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                      <IconButton
                        onClick={() => decrement(juice.id)}
                        sx={{ color: '#6D74F7', padding: '4px' }}
                      >
                        <RemoveCircleOutlineIcon fontSize="small" />
                      </IconButton>

                      <TextField
                        value={juice.sold}
                        onChange={(e) => handleSoldInput(juice.id, e.target.value)}
                        size="small"
                        inputProps={{
                          style: { textAlign: 'center', padding: '5px', width: '36px', fontWeight: 600 }
                        }}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                      />

                      <IconButton
                        onClick={() => increment(juice.id)}
                        sx={{ color: '#6D74F7', padding: '4px' }}
                      >
                        <AddCircleOutlineIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>

                  {/* subtotal */}
                  <TableCell align="center">
                    <Typography sx={{
                      color: juice.sold > 0 ? '#6D74F7' : '#ccc',
                      fontWeight: 700, fontSize: '0.95rem'
                    }}>
                      ₹{juice.sold * juice.price}
                    </Typography>
                  </TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* expenses section */}
        <Paper elevation={0} sx={{
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          marginBottom: '20px', background: 'white'
        }}>
          <Typography sx={{ fontWeight: 600, color: '#2d2d2d', fontSize: '1rem', marginBottom: '16px' }}>
            Expenses today
          </Typography>

          {expenses.map((expense) => (
            <Box key={expense.id} sx={{
              display: 'flex', gap: 2,
              alignItems: 'center', marginBottom: '12px'
            }}>
              <TextField
                placeholder="e.g. Oranges, Sugar, Ice"
                value={expense.label}
                onChange={(e) => handleExpenseChange(expense.id, 'label', e.target.value)}
                size="small"
                fullWidth
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
              />
              <TextField
                placeholder="₹ Amount"
                value={expense.amount}
                onChange={(e) => handleExpenseChange(expense.id, 'amount', e.target.value)}
                size="small"
                type="number"
                sx={{ width: '130px', '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
              />
              <IconButton
                onClick={() => removeExpense(expense.id)}
                sx={{ color: '#e53935' }}
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Box>
          ))}

          <Button
            onClick={addExpense}
            startIcon={<AddCircleOutlineIcon />}
            sx={{
              textTransform: 'none', color: '#6D74F7',
              fontSize: '0.9rem', padding: '6px 0',
              '&:hover': { background: 'transparent', opacity: 0.8 }
            }}
          >
            Add expense
          </Button>
        </Paper>
        <Paper elevation={0} sx={{
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          marginBottom: '28px', background: 'white'
        }}>
          <Typography sx={{ fontWeight: 600, color: '#2d2d2d', fontSize: '1rem', marginBottom: '16px' }}>
            Today's summary
          </Typography>
          {[
            { label: 'Total revenue', value: `₹${totalRevenue}`, color: '#6D74F7' },
            { label: 'Total expenses', value: `₹${Math.round(totalExpenses)}`, color: '#F7A74A' },
            { label: 'Profit', value: `₹${Math.round(profit)}`, color: profit >= 0 ? '#4CAF50' : '#e53935' },
          ].map((row, index, arr) => (
            <Box key={row.label} sx={{
              display: 'flex', justifyContent: 'space-between',
              padding: '10px 0',
              borderBottom: index < arr.length - 1 ? '0.5px solid #f0f0f0' : 'none'
            }}>
              <Typography sx={{ color: '#888', fontSize: '0.9rem' }}>{row.label}</Typography>
              <Typography sx={{ fontWeight: 700, color: row.color, fontSize: '1rem' }}>
                {row.value}
              </Typography>
            </Box>
          ))}
        </Paper>
        {error && (
  <Typography sx={{ color: '#e53935', textAlign: 'center', marginBottom: '12px', fontSize: '0.9rem' }}>
    {error}
  </Typography>
)}
        <Button
  fullWidth
  onClick={handleSubmit}
  disabled={loading}
  sx={{
    background: loading ? '#aaa' : '#6D74F7',
    color: 'white',
    borderRadius: '14px',
    padding: '14px',
    fontSize: '1rem',
    textTransform: 'none',
    fontWeight: 600,
    '&:hover': { background: loading ? '#aaa' : '#5a61e0' }
  }}
>
  {loading ? 'Saving...' : 'Save today\'s entry'}
</Button>

      </Box>
    </Box>
  );
}

export default DailyEntry;