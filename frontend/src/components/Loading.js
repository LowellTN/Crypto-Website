import React from "react";
import "./style/Loading.css";

export function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <h2 className="loading-text">Loading Application...</h2>
      <p className="loading-subtext">
        Please wait while we connect to the blockchain
      </p>
    </div>
  );
}
