import { useState, useEffect, useMemo } from 'react';
import { SERVICES, generateLog } from './data/mockData';
import FilterBar from './components/FilterBar';
import LogTable from './components/LogTable';


function App() {
  const [logs, setLogs] = useState([]);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  // Filter States
  const [levelFilter, setLevelFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let interval = null;
    if (isLive) {
      interval = setInterval(() => {
        const newLog = generateLog();
        setLogs(prev => [newLog, ...prev].slice(0, 100));
        setLastUpdated(new Date().toLocaleTimeString());
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLive]);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesLevel = levelFilter === 'All' || log.level === levelFilter;
      const matchesService = serviceFilter === 'All' || log.service === serviceFilter;
      const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLevel && matchesService && matchesSearch;
    });
  }, [logs, levelFilter, serviceFilter, searchQuery]);

  return (
    <div className="Dashboard-Container">
      <h1 style={{ color: '#333', marginBottom: '20px' }}>Log Monitoring Dashboard</h1>
      
      <FilterBar 
        levelFilter={levelFilter} setLevelFilter={setLevelFilter}
        serviceFilter={serviceFilter} setServiceFilter={setServiceFilter}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        isLive={isLive} setIsLive={setIsLive}
        services={SERVICES}
      />
      
      <LogTable logs={filteredLogs} />
      
      <div className="footer-info" style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
        <span>Last updated: {lastUpdated}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className={`dot ${isLive ? 'live' : 'paused'}`}></div>
          {isLive ? 'Live Updating...' : 'Updates Paused'}
        </div>
      </div>
    </div>
  );
}

export default App;