import React from "react";
import "./style/WaitingForTransactionMessage.css";

export function WaitingForTransactionMessage({ txHash }) {
  return (
    <div className="transaction-waiting">
      <div className="transaction-waiting-content">
        <div className="spinner"></div>
        <h2>Processing Transaction</h2>
        <p>Your transaction is being processed. This may take a few moments.</p>
        <div className="transaction-hash">
          <span>Transaction Hash:</span>
          <a
            href={`https://localhost:8545/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {txHash.substring(0, 10)}...{txHash.substring(txHash.length - 10)}
          </a>
        </div>
      </div>
    </div>
  );
}