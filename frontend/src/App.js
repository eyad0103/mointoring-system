import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import PCs from './components/PCs';
import Metrics from './components/Metrics';
import Errors from './components/Errors';
import History from './components/History';
import AIAssistant from './components/AIAssistant';
import APIKey from './components/APIKey';
import ErrorBoundary from './components/ErrorBoundary';
import Navigation from './components/Navigation';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      backendConnected: false,
      connectionError: null
    };
  }

  componentDidMount() {
    this.checkBackendConnection();
    this.connectionInterval = setInterval(() => {
      this.checkBackendConnection();
    }, 5000);
  }

  componentWillUnmount() {
    if (this.connectionInterval) {
      clearInterval(this.connectionInterval);
    }
  }

  async checkBackendConnection() {
    try {
      const response = await fetch('/api/health');
      if (response.ok) {
        this.setState({ 
          backendConnected: true, 
          connectionError: null 
        });
      } else {
        throw new Error(`Backend responded with ${response.status}`);
      }
    } catch (error) {
      this.setState({ 
        backendConnected: false, 
        connectionError: error.message 
      });
    }
  }

  render() {
    const { backendConnected, connectionError } = this.state;

    return (
      <ErrorBoundary>
        <Router>
          <div className="app">
            <Navigation 
              backendConnected={backendConnected}
              connectionError={connectionError}
            />
            
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/pcs" element={<PCs />} />
                <Route path="/metrics" element={<Metrics />} />
                <Route path="/errors" element={<Errors />} />
                <Route path="/history" element={<History />} />
                <Route path="/ai" element={<AIAssistant />} />
                <Route path="/api-key" element={<APIKey />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ErrorBoundary>
    );
  }
}

export default App;
