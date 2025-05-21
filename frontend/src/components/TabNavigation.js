import React from 'react';
import './style/TabNavigation.css';

export function TabNavigation({ tabs, activeTab, onTabChange }) {
  console.log("Rendering TabNavigation", tabs, activeTab);
  return (
    <div className="tab-navigation">
      <div className="tab-list">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.icon && <span className="tab-icon">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}