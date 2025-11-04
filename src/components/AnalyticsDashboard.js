import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AnalyticsDashboard = () => {
  // Mock data for demonstration
  const data = [
    { name: 'Jan', transactions: 4000, blocks: 2400 },
    { name: 'Feb', transactions: 3000, blocks: 1398 },
    { name: 'Mar', transactions: 2000, blocks: 9800 },
    { name: 'Apr', transactions: 2780, blocks: 3908 },
    { name: 'May', transactions: 1890, blocks: 4800 },
    { name: 'Jun', transactions: 2390, blocks: 3800 },
  ];

  return (
    <div>
      <h2>Analytics Dashboard</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="transactions" stroke="#8884d8" />
          <Line type="monotone" dataKey="blocks" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsDashboard;
