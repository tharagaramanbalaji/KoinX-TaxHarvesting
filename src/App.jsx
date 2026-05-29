import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from './assets/logo.png';
import { fetchCapitalGains, fetchHoldings } from './api/mockApi';
import { calculateCapitalGains } from './utils/capitalGains';
import DisclaimerBar from './components/DisclaimerBar';
import CapitalGainsCard from './components/CapitalGainsCard';
import HoldingsTable from './components/HoldingsTable';
import Loader from './components/Loader';
import './App.css';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedHoldings, setSelectedHoldings] = useState([]);
  const [showAllHoldings, setShowAllHoldings] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };


  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([fetchCapitalGains(), fetchHoldings()])
      .then(([gainsData, holdingsData]) => {
        setCapitalGains(gainsData);
        setHoldings(holdingsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch data. Please try again later.');
        setLoading(false);
      });
  }, []);

  const handleSelectRow = (holding) => {
    setSelectedHoldings((prev) => {
      const exists = prev.some((h) => h.id === holding.id);
      if (exists) {
        return prev.filter((h) => h.id !== holding.id);
      } else {
        return [...prev, holding];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedHoldings.length === holdings.length) {
      setSelectedHoldings([]);
    } else {
      setSelectedHoldings([...holdings]);
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <header className="app-header">
          <div className="header-inner">
            <img src={logoImg} alt="KoinX Logo" className="koinx-logo" />
            <button 
              type="button" 
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <span className="toggle-icon">☀️</span>
              ) : (
                <span className="toggle-icon">🌙</span>
              )}
            </button>
          </div>
        </header>
        <main className="main-content flex-center">
          <Loader />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <header className="app-header">
          <div className="header-inner">
            <img src={logoImg} alt="KoinX Logo" className="koinx-logo" />
            <button 
              type="button" 
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <span className="toggle-icon">☀️</span>
              ) : (
                <span className="toggle-icon">🌙</span>
              )}
            </button>
          </div>
        </header>
        <main className="main-content flex-center">
          <div className="error-card">
            <span className="error-icon">⚠️</span>
            <h3>Error Loading Data</h3>
            <p>{error}</p>
            <button
              className="btn-retry"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Calculate After Harvesting gains dynamically based on selected holdings
  const afterHarvestingGains = calculateCapitalGains(capitalGains, selectedHoldings);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-inner">
          <img src={logoImg} alt="KoinX Logo" className="koinx-logo" />
          <button 
            type="button" 
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <span className="toggle-icon">☀️</span>
            ) : (
              <span className="toggle-icon">🌙</span>
            )}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="title-section">
          <h1 className="page-title">Tax Harvesting</h1>
          <div className="how-link-container">
            <span 
              className="how-link"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            >
              How it works?
            </span>
            <AnimatePresence>
              {showTooltip && (
                <motion.div 
                  className="custom-tooltip"
                  initial={{ opacity: 0, y: 12, x: '-50%' }}
                  animate={{ opacity: 1, y: 8, x: '-50%' }}
                  exit={{ opacity: 0, y: 12, x: '-50%' }}
                  transition={{ duration: 0.15 }}
                  style={{ display: 'block', visibility: 'visible' }}
                >
                  <ul className="tooltip-list">
                    <li>See your capital gains for FY 2024-25 in the left card</li>
                    <li>Check boxes for assets you plan on selling to reduce your tax liability</li>
                    <li>Instantly see your updated tax liability in the right card</li>
                  </ul>
                  <div className="tooltip-pro-tip">
                    <strong>Pro tip:</strong> Experiment with different combinations of your holdings to optimize your tax liability
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <DisclaimerBar />

        <div className="gains-summary-grid">
          <CapitalGainsCard
            title="Pre Harvesting"
            data={capitalGains}
            type="pre"
            savings={0}
          />
          <CapitalGainsCard
            title="After Harvesting"
            data={afterHarvestingGains}
            type="after"
            savings={afterHarvestingGains.savings}
          />
        </div>

        <HoldingsTable
          holdings={holdings}
          selectedHoldings={selectedHoldings}
          onSelectRow={handleSelectRow}
          onSelectAll={handleSelectAll}
          showAll={showAllHoldings}
          setShowAll={setShowAllHoldings}
        />
      </main>
    </div>
  );
}
