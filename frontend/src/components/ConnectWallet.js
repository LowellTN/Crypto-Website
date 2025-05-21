import React from "react";
import { NetworkErrorMessage } from "./NetworkErrorMessage";
import "./style/ConnectWallet.css";

export function ConnectWallet({ connectWallet, networkError, dismiss }) {
  return (
    <div className="connect-container">
      <div className="connect-card">
        <div className="connect-logo">🦆</div>
        <h1 className="connect-title">Debugging Duck NFT</h1>
        <p className="connect-description">
          Connect your wallet to mint, transfer, and manage your NFTs
        </p>
        
        <div className="connect-action">
          <button 
            className="connect-button" 
            type="button" 
            onClick={connectWallet}
          >
            Connect Wallet
          </button>
        </div>
        
        <div className="network-error">
          {networkError && (
            <NetworkErrorMessage 
              message={networkError} 
              dismiss={dismiss} 
            />
          )}
        </div>
      </div>
      
      <div className="connect-footer">
        <p>Make sure you have MetaMask installed and are connected to the correct network.</p>
      </div>
    </div>
  );
}
