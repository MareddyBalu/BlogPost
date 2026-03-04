import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Articles from './pages/Articles';
import About from './pages/About';
import Newsletter from './pages/Newsletter';
import BlogPost from './pages/BlogPost';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <>
      <Header toggleTheme={toggleTheme} isDarkMode={isDarkMode} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/about" element={<About />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/article/:id" element={<BlogPost />} />
      </Routes>

      <ScrollToTop />
      <Footer />
    </>
  );
}

export default App;
