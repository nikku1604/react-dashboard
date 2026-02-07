import React from 'react';
import { formatNumber } from '../utils/helpers';
import './Header.css';

const StatCard = React.memo(({ label, value, color, icon }) => (
  <div className="stat-card" style={{ '--stat-color': color }}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-content">
      <div className="stat-value">{formatNumber(value)}</div>
      <div className="stat-label">{label}</div>
    </div>
  </div>
));

StatCard.displayName = 'StatCard';

const Header = ({ stats, isStreaming, onToggleStream, onClear, onReset }) => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-brand">
          <div className="brand-icon">⚡</div>
          <div>
            <h1 className="brand-title">Real-Time Data Processor</h1>
            <p className="brand-subtitle">High-Frequency Monitoring Dashboard</p>
          </div>
        </div>
        
        <div className="header-controls">
          <button 
            className={`control-btn ${isStreaming ? 'streaming' : 'paused'}`}
            onClick={onToggleStream}
          >
            <span className="btn-icon">{isStreaming ? '⏸' : '▶'}</span>
            {isStreaming ? 'Pause Stream' : 'Resume Stream'}
          </button>
          <button className="control-btn secondary" onClick={onReset}>
            <span className="btn-icon">🔄</span>
            Reset
          </button>
          <button className="control-btn danger" onClick={onClear}>
            <span className="btn-icon">🗑</span>
            Clear
          </button>
        </div>
      </div>

      <div className="stats-container">
        <StatCard 
          label="Total Records" 
          value={stats.total} 
          color="var(--accent-secondary)"
          icon="📊"
        />
        <StatCard 
          label="Active" 
          value={stats.active} 
          color="var(--accent-primary)"
          icon="✓"
        />
        <StatCard 
          label="Warnings" 
          value={stats.warning} 
          color="var(--accent-warning)"
          icon="⚠"
        />
        <StatCard 
          label="Errors" 
          value={stats.error} 
          color="var(--accent-danger)"
          icon="✕"
        />
        <StatCard 
          label="Idle" 
          value={stats.idle} 
          color="var(--text-muted)"
          icon="○"
        />
        <StatCard 
          label="Avg Latency" 
          value={`${stats.avgLatency}ms`} 
          color="var(--accent-secondary)"
          icon="⏱"
        />
      </div>
    </header>
  );
};

export default React.memo(Header);
