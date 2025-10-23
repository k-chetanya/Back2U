import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Guest/Home';
import Dashboard from './pages/Private-Account/Dashboard';
import LostItems from './pages/Private-Account/LostItems';
import FoundItems from './pages/Private-Account/FoundItems';
import ReportItem from './pages/Private-Account/ReportItem';
import Login from './pages/Autherization/Login';
import Register from './pages/Autherization/Register';
import Profile from './pages/Private-Account/Profile';
import ItemDetails from './pages/Private-Account/ItemDetails';
import FAQ from './pages/Guest/FAQ';
import About from './pages/Guest/About';
import Contact from './pages/Guest/Contact';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [theme, setTheme] = useState('light');

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('lostFoundUser');
    const savedItems = localStorage.getItem('lostFoundItems');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  // Save items to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('lostFoundItems', JSON.stringify(items));
  }, [items]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('lostFoundUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lostFoundUser');
  };

  const register = (userData) => {
    setUser(userData);
    localStorage.setItem('lostFoundUser', JSON.stringify(userData));
  };

  const addItem = (newItem) => {
    const itemWithId = {
      ...newItem,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'active',
      userId: user?.id,
      userName: user?.name
    };
    setItems(prevItems => [itemWithId, ...prevItems]);
    return itemWithId;
  };

  const updateItem = (id, updates) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const deleteItem = (id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const markAsFound = (id) => {
    updateItem(id, { status: 'found', foundDate: new Date().toISOString() });
  };

  const markAsReturned = (id) => {
    updateItem(id, { status: 'returned', returnedDate: new Date().toISOString() });
  };

  return (
    <Router>
      <div className="app">
        <Navbar user={user} onLogout={logout} theme={theme} onThemeToggle={toggleTheme} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home user={user} theme={theme} />} />
            <Route path="/login" element={!user ? <Login onLogin={login} theme={theme} /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!user ? <Register onRegister={register} theme={theme} /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} items={items} theme={theme} /> : <Navigate to="/login" />} />
            <Route path="/lost" element={<LostItems items={items} theme={theme} />} />
            <Route path="/found" element={<FoundItems items={items} theme={theme} />} />
            <Route path="/report" element={user ? <ReportItem onAddItem={addItem} theme={theme} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <Profile user={user} theme={theme} /> : <Navigate to="/login" />} />
            <Route path="/item/:id" element={<ItemDetails items={items} onMarkAsFound={markAsFound} onMarkAsReturned={markAsReturned} user={user} theme={theme} />} />
            
            {/* Add the new pages here */}
            <Route path="/faq" element={<FAQ theme={theme} />} />
            <Route path="/about" element={<About theme={theme} />} />
            <Route path="/contact" element={<Contact theme={theme} />} />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer theme={theme} />
      </div>
    </Router>
  );
}

export default App;