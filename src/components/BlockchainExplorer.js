import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const BlockchainExplorer = () => {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const provider = new ethers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_INFURA_KEY');
        const latestBlockNumber = await provider.getBlockNumber();
        const blockPromises = [];

        for (let i = 0; i < 10; i++) {
          blockPromises.push(provider.getBlock(latestBlockNumber - i));
        }

        const fetchedBlocks = await Promise.all(blockPromises);
        setBlocks(fetchedBlocks);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching blocks:', error);
        setLoading(false);
      }
    };

    fetchBlocks();
  }, []);

  if (loading) return <div>Loading blocks...</div>;

  return (
    <div>
      <h2>Latest Blocks</h2>
      <ul>
        {blocks.map((block) => (
          <li key={block.number}>
            Block #{block.number} - {block.transactions.length} transactions
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlockchainExplorer;
