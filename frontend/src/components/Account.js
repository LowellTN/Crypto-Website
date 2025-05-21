import React, { useState, useEffect } from 'react';
import './style/Account.css';

export function Account({ account, balance, contract }) {
  const [ownedTokens, setOwnedTokens] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOwnedTokens() {
      if (!contract || !account) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const balanceNum = parseInt(balance);
        const tokens = [];
        
        for (let i = 0; i < balanceNum; i++) {
          try {
            const tokenId = await contract.tokenOfOwnerByIndex(account, i);
            tokens.push(tokenId.toString());
          } catch (err) {
            console.error("Error getting token by index:", err);
            break;
          }
        }
        
        setOwnedTokens(tokens);
      } catch (err) {
        console.error("Error fetching owned tokens:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchOwnedTokens();
  }, [contract, account, balance]);

  function shortenAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  return (
    <div className="account-container">
      <div className="account-header">
        <h2>Account Details</h2>
      </div>
      
      <div className="account-card">
        <div className="account-info">
          <div className="info-row">
            <span className="info-label">Address:</span>
            <span className="info-value">
              <span className="address">{shortenAddress(account)}</span>
              <button 
                className="copy-button"
                onClick={() => {
                  navigator.clipboard.writeText(account);
                  alert('Address copied to clipboard!');
                }}
              >
                Copy
              </button>
            </span>
          </div>
          <div className="info-row">
            <span className="info-label">NFT Balance:</span>
            <span className="info-value highlight">{balance || "0"}</span>
          </div>
        </div>
      </div>

      <div className="account-nfts">
        <h3>Your NFTs</h3>
        
        {isLoading ? (
          <div className="loading-nfts">Loading your NFTs...</div>
        ) : ownedTokens.length > 0 ? (
          <div className="nft-grid">
            {ownedTokens.map(tokenId => (
              <div className="nft-item" key={tokenId}>
                <div className="nft-placeholder">
                  <span className="nft-number">#{tokenId}</span>
                </div>
                <div className="nft-details">
                  <span className="nft-title">DebuggingDuck #{tokenId}</span>
                  <span className="nft-id">Token ID: {tokenId}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-nfts">
            <p>You don't own any NFTs yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}