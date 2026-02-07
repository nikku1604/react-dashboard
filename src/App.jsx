import React from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import VirtualizedList from './components/VirtualizedList';
import { useRealtimeData } from './hooks/useRealtimeData';
import { useDataFilter } from './hooks/useDataFilter';
import './App.css';

function App() {
  // Real-time data management
  const {
    data,
    stats,
    isStreaming,
    toggleStreaming,
    clearData,
    resetData,
  } = useRealtimeData(5000, 100);

  // Data filtering
  const {
    filters,
    filteredData,
    updateFilter,
    resetFilters,
  } = useDataFilter(data);

  return (
    <div className="app">
      <Header
        stats={stats}
        isStreaming={isStreaming}
        onToggleStream={toggleStreaming}
        onClear={clearData}
        onReset={resetData}
      />

      <FilterBar
        filters={filters}
        updateFilter={updateFilter}
        resetFilters={resetFilters}
        recordCount={filteredData.length}
      />

      <VirtualizedList data={filteredData} />

      <footer className="app-footer">
        <div className="footer-content">
          <p className="footer-text">
            ⚡ Real-Time Data Processor - Built with React {React.version}
          </p>
          <p className="footer-stats">
            Handling {stats.total.toLocaleString()} records with zero lag
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
