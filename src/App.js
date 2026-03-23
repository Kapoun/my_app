import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import About from './About/about';
import Dashboard from './Dashboard/dashboard';
import Contact from './Contact/contact';
import Register from './Register/register';
import Donation from './Donation/donation';
import Services from './Services/services';
import './App.css';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </Router>
  );
}
export default App;
