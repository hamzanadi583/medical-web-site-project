import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import GuestBooking from './components/GuestBooking';
// import GuestBooking from './pages/GuestBooking';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/guest-booking" element={<GuestBooking />} />
      </Routes>
    </Router>
  );
}
export default App;