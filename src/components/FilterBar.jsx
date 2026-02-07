import React, { useCallback } from 'react';
import './FilterBar.css';

const FilterBar = ({ filters, updateFilter, resetFilters, recordCount }) => {
  const handleSearchChange = useCallback((e) => {
    updateFilter('searchTerm', e.target.value);
  }, [updateFilter]);

  const handleStatusChange = useCallback((e) => {
    updateFilter('status', e.target.value);
  }, [updateFilter]);

  const handleSourceChange = useCallback((e) => {
    updateFilter('source', e.target.value);
  }, [updateFilter]);

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label">
          <span className="label-icon">🔍</span>
          Search
        </label>
        <input
          type="text"
          className="filter-input"
          placeholder="Search by ID or message..."
          value={filters.searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">
          <span className="label-icon">📊</span>
          Status
        </label>
        <select 
          className="filter-select" 
          value={filters.status}
          onChange={handleStatusChange}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
          <option value="idle">Idle</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">
          <span className="label-icon">🔧</span>
          Source
        </label>
        <select 
          className="filter-select" 
          value={filters.source}
          onChange={handleSourceChange}
        >
          <option value="all">All Sources</option>
          <option value="API-Gateway">API Gateway</option>
          <option value="Database">Database</option>
          <option value="Cache">Cache</option>
          <option value="Stream-Processor">Stream Processor</option>
          <option value="Auth-Service">Auth Service</option>
        </select>
      </div>

      <div className="filter-actions">
        <button className="filter-reset-btn" onClick={resetFilters}>
          <span className="btn-icon">↺</span>
          Reset Filters
        </button>
        <div className="filter-result-count">
          <span className="count-value">{recordCount}</span>
          <span className="count-label">records</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(FilterBar);
