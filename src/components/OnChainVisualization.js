import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const OnChainVisualization = () => {
  // Mock data for demonstration
  const data = [
    { name: 'DeFi', value: 4000 },
    { name: 'NFT', value: 3000 },
    { name: 'DEX', value: 2000 },
    { name: 'Lending', value: 2780 },
    { name: 'Others', value: 1890 },
  ];

  return (
    <div>
      <h2>On-Chain Visualization</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OnChainVisualization;
