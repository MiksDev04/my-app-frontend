import Signin from './pages/Signin.tsx';
import Signup from './pages/Signup.tsx';
import Dashboard from './pages/Dashboard.tsx';
import Goals from './pages/Goals.tsx';
import Journal from './pages/Journal.tsx';
import Budget from './pages/Budget.tsx';
import Workout from './pages/Workout.tsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/journal" element={<Journal />} />
      </Routes>
    </Router>
  );
}