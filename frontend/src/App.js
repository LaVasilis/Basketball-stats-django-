import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegisterPage from './components/Register'; // Adjust the import path as needed
import LoginPage from './components/Login'; // Adjust the import path as needed
import MyStats from './components/MyStats'; // Make sure this path is correct
import HomePage from './components/Home'; // Correct import path for Home component
import Navbar from './components/Navbar'; // Correct import path for Navbar
import SettingsPage from './components/SettingsPage'; // Correct import path for Navbar

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/Home" element={<HomePage />} />
        <Route path="/mystats" element={<MyStats />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Router>
  );
};

export default App;
