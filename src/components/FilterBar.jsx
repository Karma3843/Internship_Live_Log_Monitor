import React from "react"

export default function FilterBar({
    levelFilter, setLevelFilter,
    serviceFilter, setServiceFilter,
    searchQuery, setSearchQuery,
    isLive,setIsLive,
    services
}) {
    return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Level:</label>
        <select 
          value={levelFilter} 
          onChange={(e) => setLevelFilter(e.target.value)}
        >
          <option value="All">All Levels</option>
          <option value="INFO">INFO</option>
          <option value="WARNING">WARNING</option>
          <option value="ERROR">ERROR</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Service:</label>
        <select 
          value={serviceFilter} 
          onChange={(e) => setServiceFilter(e.target.value)}
        >
          <option value="All">All Services</option>
          {services.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="search-group">
        <input 
          type="text" 
          placeholder="Search messages..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="toggle-group">
        <span>Live Updates:</span>
        <label className="switch">
          <input 
            type="checkbox" 
            checked={isLive} 
            onChange={() => setIsLive(!isLive)} 
          />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}
