import React from "react";
import "./style/NoTokensMessage.css";

export function NoTokensMessage({ selectedAddress, onMint, refreshBalance }) {
  return (
    <div className="no-tokens-container">
      <div className="no-tokens-content">
        <div className="no-tokens-icon">🦆</div>
        <h2 className="no-tokens-title">No NFTs Found</h2>
        <p className="no-tokens-message">
          You don't have any NFTs in your wallet yet.
        </p>
        
        <div className="button-group">
          <button className="mint-nft-button" onClick={onMint}>
            Mint Your First NFT
          </button>
          
          <button className="refresh-button" onClick={refreshBalance}>
            Refresh Balance
          </button>
        </div>
        
        <div className="faucet-info">
          <p>If you need ETH for gas fees, run this command in your terminal:</p>
          <div className="code-block">
            <code>npx hardhat --network localhost faucet --to {selectedAddress}</code>
            <button 
              className="copy-code-button"
              onClick={() => {
                navigator.clipboard.writeText(`npx hardhat --network localhost faucet --to ${selectedAddress}`);
                alert('Command copied to clipboard!');
              }}
            >
              Copy
            </button>
          </div>
          <p className="note">After running the command, click "Refresh Balance" to see your NFT.</p>
        </div>
      </div>
    </div>
  );
}
