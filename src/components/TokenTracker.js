import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const TokenTracker = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        // This is a simplified example. In a real app, you'd use The Graph or another indexer
        const provider = new ethers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_INFURA_KEY');

        // Example ERC-20 tokens
        const tokenAddresses = [
          '0xA0b86a33E6441e88C5F2712C3E9b74F5F0c6e67C', // USDC
          '0x6B175474E89094C44Da98b954EedeAC495271d0F', // DAI
        ];

        const tokenPromises = tokenAddresses.map(async (address) => {
          const contract = new ethers.Contract(address, [
            'function symbol() view returns (string)',
            'function totalSupply() view returns (uint256)',
          ], provider);

          const symbol = await contract.symbol();
          const totalSupply = await contract.totalSupply();

          return { address, symbol, totalSupply: ethers.formatEther(totalSupply) };
        });

        const fetchedTokens = await Promise.all(tokenPromises);
        setTokens(fetchedTokens);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tokens:', error);
        setLoading(false);
      }
    };

    fetchTokens();
  }, []);

  if (loading) return <div>Loading tokens...</div>;

  return (
    <div>
      <h2>Token Tracker</h2>
      <ul>
        {tokens.map((token) => (
          <li key={token.address}>
            {token.symbol}: {token.totalSupply} total supply
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TokenTracker;
