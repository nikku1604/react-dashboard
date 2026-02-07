import { useState, useMemo } from 'react';

export const useDataFilter = (data) => {
  const [filters, setFilters] = useState({
    status: 'all',
    source: 'all',
    searchTerm: '',
  });

  const filteredData = useMemo(() => {
    return data.filter(record => {
      const statusMatch = filters.status === 'all' || record.status === filters.status;
      const sourceMatch = filters.source === 'all' || record.source === filters.source;
      const searchMatch = filters.searchTerm === '' || 
        record.message.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        record.id.toString().includes(filters.searchTerm);

      return statusMatch && sourceMatch && searchMatch;
    });
  }, [data, filters]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      status: 'all',
      source: 'all',
      searchTerm: '',
    });
  };

  return {
    filters,
    filteredData,
    updateFilter,
    resetFilters,
  };
};
