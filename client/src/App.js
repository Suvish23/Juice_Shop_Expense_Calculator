import Homepage from './screens/HomePage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import DailyEntry from './components/DailyEntry';
import Analysis from './components/Analysis';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/analysis' element={<Analysis/> }/>
        <Route path='/daily-entry' element={<DailyEntry />} />
      </Routes>
    </Router>
  );
}

export default App;