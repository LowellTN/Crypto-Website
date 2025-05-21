import React, { useState, useEffect } from 'react';
import './style/NFTGallery.css';

export function NFTGallery({ account, balance, contract }) {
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
            // If your contract supports ERC721Enumerable:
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

  return (
    <div className="nft-gallery-container">
      <div className="nft-gallery-header">
        <h2>My NFT Collection</h2>
        <p className="nft-gallery-subtitle">
          Browse and manage your DebuggingDuck NFTs
        </p>
      </div>
      
      {isLoading ? (
        <div className="loading-nfts">
          <div className="small-spinner"></div>
          <p>Loading your NFTs...</p>
        </div>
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
  );
}