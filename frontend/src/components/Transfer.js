import React, { useState } from "react";
import { ethers } from "ethers";
import './style/Transfer.css';

export function Transfer({ transferTokens, tokenSymbol }) {
  const [to, setTo] = useState('');
  const [tokenId, setTokenId] = useState('');
  const [isValidAddress, setIsValidAddress] = useState(true);
  
  const handleAddressChange = (e) => {
    const address = e.target.value;
    setTo(address);
    setIsValidAddress(address === '' || ethers.utils.isAddress(address));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!ethers.utils.isAddress(to)) {
      setIsValidAddress(false);
      return;
    }
    
    if (!tokenId || isNaN(parseInt(tokenId))) {
      alert('Please enter a valid token ID');
      return;
    }
    
    transferTokens(to, tokenId);
  };
  
  return (
    <div className="transfer-container">
      <div className="transfer-header">
        <h2>Transfer NFT</h2>
        <p className="transfer-subtitle">
          Transfer your NFT to another address
        </p>
      </div>
      
      <div className="transfer-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="tokenId">Token ID</label>
            <input
              id="tokenId"
              className="form-control"
              type="number"
              step="1"
              name="tokenId"
              placeholder="Enter the token ID to transfer"
              required
              value={tokenId}
              onChange={(e) => setTokenId(e.target.value)}
            />
            <small className="form-text">Enter the ID of the NFT you want to transfer</small>
          </div>
          
          <div className={`form-group ${!isValidAddress ? 'error' : ''}`}>
            <label htmlFor="to">Recipient Address</label>
            <input 
              id="to"
              className={`form-control ${!isValidAddress ? 'is-invalid' : ''}`}
              type="text" 
              name="to" 
              placeholder="0x..."
              required
              value={to}
              onChange={handleAddressChange}
            />
            {!isValidAddress && (
              <div className="invalid-feedback">
                Please enter a valid Ethereum address
              </div>
            )}
            <small className="form-text">The address that will receive the NFT</small>
          </div>
          
          <button className="transfer-button" type="submit">
            Transfer NFT
          </button>
        </form>
      </div>
    </div>
  );
}