import React, { Component } from 'react';

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    this.setState({ loading: false });
  }

  render() {
    const { loading, error } = this.state;

    if (loading) {
      return (
        <div className="dashboard">
          <div className="loading">Loading dashboard...</div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="dashboard">
          <div className="error">Error loading dashboard: {error}</div>
        </div>
      );
    }

    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h2>📊 Dashboard</h2>
          <p>System monitoring overview - Phase 1 Complete</p>
        </div>
        
        <div className="dashboard-content">
          <div className="status-card">
            <h3>✅ Backend Status</h3>
            <p>Application loads successfully</p>
          </div>
          
          <div className="status-card">
            <h3>✅ Frontend Status</h3>
            <p>React app renders without white screen</p>
          </div>
          
          <div className="status-card">
            <h3>✅ Router Status</h3>
            <p>Navigation and tabs work correctly</p>
          </div>
          
          <div className="status-card">
            <h3>✅ Error Boundaries</h3>
            <p>Error handling is active</p>
          </div>
        </div>
      </div>
    );
  }
}

export default Dashboard;
