require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();
require("./tasks/faucet");

module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat: {}
  }
};