import React, { useMemo, useCallback } from 'react';
import { FixedSizeList as List } from 'react-window';
import { formatTime, getStatusColor } from '../utils/helpers';
import './VirtualizedList.css';

// Memoized row component to prevent unnecessary re-renders
const Row = React.memo(({ data, index, style }) => {
  const record = data[index];
  const statusColor = getStatusColor(record.status);

  return (
    <div 
      className="list-row" 
      style={{
        ...style,
        '--status-color': statusColor,
      }}
    >
      <div className="row-status">
        <div className="status-indicator" />
      </div>
      
      <div className="row-id">
        <span className="id-label">#</span>
        <span className="id-value">{record.id}</span>
      </div>

      <div className="row-timestamp">
        {formatTime(record.timestamp)}
      </div>

      <div className="row-source">
        <span className="source-badge">{record.source}</span>
      </div>

      <div className="row-metric">
        <div className="metric-container">
          <span className="metric-label">{record.metric}</span>
          <span className="metric-value">{record.value}%</span>
        </div>
      </div>

      <div className="row-message">
        {record.message}
      </div>

      <div className="row-latency">
        <span className="latency-value">{record.latency}</span>
        <span className="latency-unit">ms</span>
      </div>

      <div className="row-status-label">
        <span className="status-badge">{record.status}</span>
      </div>
    </div>
  );
});

Row.displayName = 'Row';

const VirtualizedList = ({ data }) => {
  // Get container dimensions
  const containerHeight = useMemo(() => {
    return window.innerHeight - 400; // Adjust based on header and filter bar
  }, []);

  const itemData = useMemo(() => data, [data]);

  // Empty state
  if (data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3 className="empty-title">No Records Found</h3>
        <p className="empty-text">
          Try adjusting your filters or start the data stream
        </p>
      </div>
    );
  }

  return (
    <div className="virtualized-list-container">
      <div className="list-header">
        <div className="header-cell status-col">Status</div>
        <div className="header-cell id-col">ID</div>
        <div className="header-cell time-col">Timestamp</div>
        <div className="header-cell source-col">Source</div>
        <div className="header-cell metric-col">Metric</div>
        <div className="header-cell message-col">Message</div>
        <div className="header-cell latency-col">Latency</div>
        <div className="header-cell status-label-col">Status</div>
      </div>

      <List
        height={containerHeight}
        itemCount={data.length}
        itemSize={70}
        width="100%"
        itemData={itemData}
        overscanCount={5}
      >
        {Row}
      </List>
    </div>
  );
};

export default React.memo(VirtualizedList);
