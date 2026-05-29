import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import infoImg from '../assets/Info.png';

export default function DisclaimerBar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`disclaimer-container ${isOpen ? 'open' : ''}`}>
      <div className="disclaimer-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="disclaimer-header-left">
          <img src={infoImg} alt="Info" className="disclaimer-info-icon" />
          <span className="disclaimer-title">Important Notes & Disclaimers</span>
        </div>
        <motion.span 
          className="chevron-icon"
          animate={{ rotate: isOpen ? 135 : -45 }}
          transition={{ duration: 0.2 }}
        ></motion.span>
      </div>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            className="disclaimer-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <ul className="disclaimer-list">
              <li>Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
              <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
              <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
              <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
              <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

