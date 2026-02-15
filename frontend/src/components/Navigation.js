import React, { Component } from 'react';
import { Link, useLocation } from 'react-router-dom';

class Navigation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: '/'
    };
  }

  static getDerivedStateFromProps(props, state) {
    const location = useLocation();
    return {
      activeTab: location.pathname
    };
  }

  render() {
    const { backendConnected, connectionError } = this.props;
    const { activeTab } = this.state;

    const tabs = [
      { path: '/', name: 'Dashboard', icon: '📊' },
      { path: '/pcs', name: 'PCs', icon: '💻' },
      { path: '/metrics', name: 'Metrics', icon: '📈' },
      { path: '/errors', name: 'Errors', icon: '⚠️' },
      { path: '/history', name: 'History', icon: '📋' },
      { path: '/ai', name: 'AI Assistant', icon: '🤖' },
      { path: '/api-key', name: 'API Key', icon: '🔑' }
    ];

    return (
      <nav className="navigation">
        <div className="nav-header">
          <h1>🖥️ System Monitor</h1>
          <div className={`connection-status ${backendConnected ? 'connected' : 'disconnected'}`}>
            <span className="status-indicator"></span>
            {backendConnected ? 'Connected' : connectionError || 'Disconnected'}
          </div>
        </div>
        
        <div className="nav-tabs">
          {tabs.map(tab => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`nav-tab ${activeTab === tab.path ? 'active' : ''}`}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-name">{tab.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    );
  }
}

export default Navigation;
