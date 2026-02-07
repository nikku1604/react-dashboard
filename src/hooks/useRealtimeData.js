import { useState, useEffect, useRef, useCallback } from 'react';

// Simulated data generator
const generateRecord = (id) => {
  const statuses = ['active', 'warning', 'error', 'idle'];
  const sources = ['API-Gateway', 'Database', 'Cache', 'Stream-Processor', 'Auth-Service'];
  const metrics = ['CPU', 'Memory', 'Network', 'Disk', 'Requests'];
  
  return {
    id,
    timestamp: Date.now(),
    source: sources[Math.floor(Math.random() * sources.length)],
    metric: metrics[Math.floor(Math.random() * metrics.length)],
    value: Math.floor(Math.random() * 100),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    message: `Processing event ${id}`,
    latency: Math.floor(Math.random() * 500),
  };
};

export const useRealtimeData = (initialCount = 5000, streamInterval = 100) => {
  const [data, setData] = useState(() => 
    Array.from({ length: initialCount }, (_, i) => generateRecord(i))
  );
  const [isStreaming, setIsStreaming] = useState(true);
  const [stats, setStats] = useState({
    total: initialCount,
    active: 0,
    warning: 0,
    error: 0,
    idle: 0,
    avgLatency: 0,
  });
  
  const idCounterRef = useRef(initialCount);
  const intervalRef = useRef(null);

  // Memoized stats calculator
  const calculateStats = useCallback((records) => {
    const statusCounts = { active: 0, warning: 0, error: 0, idle: 0 };
    let totalLatency = 0;

    records.forEach(record => {
      statusCounts[record.status]++;
      totalLatency += record.latency;
    });

    return {
      total: records.length,
      ...statusCounts,
      avgLatency: Math.round(totalLatency / records.length),
    };
  }, []);

  // Start/Stop streaming
  const toggleStreaming = useCallback(() => {
    setIsStreaming(prev => !prev);
  }, []);

  // Clear all data
  const clearData = useCallback(() => {
    setData([]);
    idCounterRef.current = 0;
    setStats({
      total: 0,
      active: 0,
      warning: 0,
      error: 0,
      idle: 0,
      avgLatency: 0,
    });
  }, []);

  // Reset to initial state
  const resetData = useCallback(() => {
    const initialData = Array.from({ length: initialCount }, (_, i) => generateRecord(i));
    setData(initialData);
    idCounterRef.current = initialCount;
    setStats(calculateStats(initialData));
  }, [initialCount, calculateStats]);

  // Stream effect
  useEffect(() => {
    if (!isStreaming) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setData(prevData => {
        // Add new record and keep only last 10000 records for performance
        const newRecord = generateRecord(idCounterRef.current++);
        const updatedData = [newRecord, ...prevData].slice(0, 10000);
        
        // Update stats
        setStats(calculateStats(updatedData));
        
        return updatedData;
      });
    }, streamInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isStreaming, streamInterval, calculateStats]);

  // Initial stats calculation
  useEffect(() => {
    setStats(calculateStats(data));
  }, [data.length === initialCount]); // Only on mount

  return {
    data,
    stats,
    isStreaming,
    toggleStreaming,
    clearData,
    resetData,
  };
};
