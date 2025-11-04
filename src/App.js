import React from 'react';
import './App.css';
import BlockchainExplorer from './components/BlockchainExplorer';
import TokenTracker from './components/TokenTracker';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import OnChainVisualization from './components/OnChainVisualization';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>BlockSight - Fast Blockchain Explorer</h1>
      </header>
      <main>
        <BlockchainExplorer />
        <TokenTracker />
        <AnalyticsDashboard />
        <OnChainVisualization />
      </main>
    </div>
  );
}

export default App;
