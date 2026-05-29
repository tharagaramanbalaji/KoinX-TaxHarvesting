import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CapitalGainsCard({ title, data, type, savings }) {
  const isAfter = type === 'after';
  
  const formatCurrency = (val) => {
    if (val === undefined || val === null) return '-';
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(absVal);
    
    return isNegative ? `-$ ${formatted.replace('$', '')}` : `$ ${formatted.replace('$', '')}`;
  };

  const formatNetCurrency = (val) => {
    if (val === undefined || val === null) return '-';
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(absVal);
    
    // Net capital gains label styling
    return isNegative ? `- $ ${formatted.replace('$', '')}` : `$ ${formatted.replace('$', '')}`;
  };

  return (
    <motion.div 
      className={`gains-card ${isAfter ? 'gains-card-after' : 'gains-card-pre'}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="card-header-title">{title}</div>
      
      <table className="gains-card-table">
        <thead>
          <tr>
            <th></th>
            <th>Short-term</th>
            <th>Long-term</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="row-label">Profits</td>
            <td className="value-cell">{formatCurrency(data.shortTerm.profits)}</td>
            <td className="value-cell">{formatCurrency(data.longTerm.profits)}</td>
          </tr>
          <tr>
            <td className="row-label">Losses</td>
            <td className="value-cell">-{formatCurrency(data.shortTerm.losses).replace('-', '')}</td>
            <td className="value-cell">-{formatCurrency(data.longTerm.losses).replace('-', '')}</td>
          </tr>
          <tr className="highlight-row">
            <td className="row-label">Net Capital Gains</td>
            <td className="value-cell font-bold">{formatNetCurrency(data.shortTerm.net)}</td>
            <td className="value-cell font-bold">{formatNetCurrency(data.longTerm.net)}</td>
          </tr>
        </tbody>
      </table>
      
      <div className="card-footer-summary">
        <span className="summary-label">
          {isAfter ? 'Effective Capital Gains:' : 'Realised Capital Gains:'}
        </span>
        <span className="summary-value">
          {formatNetCurrency(isAfter ? data.effectiveGains : data.realisedGains)}
        </span>
      </div>

      <AnimatePresence initial={false}>
        {isAfter && savings > 0 && (
          <motion.div 
            className="savings-banner"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 4 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <span className="sparkles-emoji">🎉</span>
            <span className="savings-text">
              You are going to save upto <strong>$ {savings}</strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

