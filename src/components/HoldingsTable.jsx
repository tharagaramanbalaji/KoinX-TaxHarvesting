import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import bitcoinImg from '../assets/bitcoin.png';
import ethereumImg from '../assets/ethereum.png';
import polygonImg from '../assets/polygon.png';
import tetherImg from '../assets/Tether.png';

const symbolToLogo = {
  BTC: bitcoinImg,
  ETH: ethereumImg,
  MATIC: polygonImg,
  USDT: tetherImg,
};

export default function HoldingsTable({
  holdings,
  selectedHoldings,
  onSelectRow,
  onSelectAll,
  showAll,
  setShowAll,
}) {
  const [sortField, setSortField] = useState(null); // 'stcg' or 'ltcg'
  const [sortDirection, setSortDirection] = useState('desc'); // 'asc' or 'desc'

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortDirection === 'desc') {
        setSortDirection('asc');
      } else {
        setSortField(null);
      }
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedHoldings = useMemo(() => {
    if (!sortField) return holdings;
    return [...holdings].sort((a, b) => {
      const valA = a[sortField] || 0;
      const valB = b[sortField] || 0;
      return sortDirection === 'asc' ? valA - valB : valB - valA;
    });
  }, [holdings, sortField, sortDirection]);

  const visibleHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 4);
  
  const isSelected = (id) => selectedHoldings.some((h) => h.id === id);
  const isAllSelected = holdings.length > 0 && selectedHoldings.length === holdings.length;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const renderSortIndicator = (field) => {
    if (sortField !== field) {
      return (
        <span className="sort-indicator">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>
          </svg>
        </span>
      );
    }
    return (
      <span className={`sort-indicator active ${sortDirection}`}>
        {sortDirection === 'asc' ? (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m18 15-6-6-6 6"/>
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        )}
      </span>
    );
  };

  return (
    <motion.div 
      className="holdings-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
    >
      <div className="holdings-header-title">Holdings</div>
      
      <div className="table-responsive-container">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="checkbox-col">
                <input
                  type="checkbox"
                  id="select-all-holdings"
                  checked={isAllSelected}
                  onChange={onSelectAll}
                  aria-label="Select all holdings"
                />
              </th>
              <th>Asset</th>
              <th className="text-right">
                Holdings
                <div className="sub-header-label hide-on-mobile">Current Market Rate</div>
              </th>
              <th className="text-right hide-on-mobile">Total Current Value</th>
              <th 
                className="text-center sortable-header hide-on-mobile" 
                onClick={() => handleSort('stcg')}
              >
                <div className="sort-header-content">
                  Short-term
                  {renderSortIndicator('stcg')}
                </div>
              </th>
              <th 
                className="text-center sortable-header hide-on-mobile" 
                onClick={() => handleSort('ltcg')}
              >
                <div className="sort-header-content">
                  Long-Term
                  {renderSortIndicator('ltcg')}
                </div>
              </th>
              <th className="text-right hide-on-mobile">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding) => {
              const selected = isSelected(holding.id);
              return (
                <tr 
                  key={holding.id} 
                  className={selected ? 'selected-row' : ''}
                >
                  <td className="checkbox-col">
                    <input
                      type="checkbox"
                      id={`select-${holding.id}`}
                      checked={selected}
                      onChange={() => onSelectRow(holding)}
                      aria-label={`Select ${holding.name}`}
                    />
                  </td>
                  <td>
                    <div className="asset-cell">
                      <img
                        className="asset-logo"
                        src={symbolToLogo[holding.symbol] || ''}
                        alt={holding.name}
                      />
                      <div className="asset-details">
                        <span className="asset-name">{holding.name}</span>
                        <span className="asset-symbol">{holding.symbol}</span>
                      </div>
                    </div>
                  </td>
                  <td className="text-right font-medium">
                    {holding.quantity} {holding.symbol}
                    <div className="sub-value-label hide-on-mobile">
                      {formatCurrency(holding.price)}/{holding.symbol}
                    </div>
                    <div className="sub-value-label show-on-mobile">
                      {formatCurrency(holding.totalValue)}
                    </div>
                  </td>
                  <td className="text-right font-medium hide-on-mobile">
                    {formatCurrency(holding.totalValue)}
                  </td>
                  <td className="text-center hide-on-mobile">
                    <span className={`badge badge-${holding.stcgDisplayColor}`}>
                      {holding.stcgDisplay}
                    </span>
                    <div className="sub-value-label text-center">
                      {holding.stcgBalance} {holding.symbol}
                    </div>
                  </td>
                  <td className="text-center hide-on-mobile">
                    <span className={`badge badge-${holding.ltcgDisplayColor}`}>
                      {holding.ltcgDisplay}
                    </span>
                    <div className="sub-value-label text-center">
                      {holding.ltcgBalance} {holding.symbol}
                    </div>
                  </td>
                  <td className="text-right font-medium amount-to-sell-cell hide-on-mobile">
                    {selected ? `${holding.quantity} ${holding.symbol}` : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="table-footer-actions">
        <button
          type="button"
          id="toggle-view-all"
          className="btn-link"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'View less' : 'View more'}
        </button>
      </div>
    </motion.div>
  );
}

