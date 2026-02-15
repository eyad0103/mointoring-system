import React, { Component } from 'react';

class PCs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      error: null
    };
  }

  render() {
    return (
      <div className="pcs">
        <div className="pcs-header">
          <h2>💻 PCs</h2>
          <p>PC registration - Coming in Phase 2</p>
        </div>
        
        <div className="pcs-content">
          <div className="placeholder">
            <p>Phase 1: Tab navigation working</p>
          </div>
        </div>
      </div>
    );
  }
}

export default PCs;
