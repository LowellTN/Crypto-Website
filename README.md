# DebuggingDuckNFT Dapp – Launch & Usage Guide

Welcome to the DebuggingDuckNFT project! This guide will walk you through setting up, deploying, and running the full-stack NFT Dapp, including connecting with MetaMask.

---

## Prerequisites

- **Node.js** (v16+ recommended)
- **npm** (comes with Node.js)
- **MetaMask** browser extension ([Download here](https://metamask.io/download/))

---

## 1. Clone the Repository

```sh
git clone <your-repo-url>
cd groupe04
```

---

## 2. Install Dependencies

```sh
npm install
```

---

## 3. Configure MetaMask

1. Create a new wallet or import an existing one.
2. Connect to the Ethereum network (or the appropriate network for your project).
3. Add some test ETH to your wallet (if needed, use a faucet).

---

## 4. Deploy the Smart Contract

```sh
npx hardhat run scripts/deploy.js --network <your-network>
```

---

## 5. Interact with the Contract

You can interact with the deployed contract using the provided frontend, or directly through MetaMask and Etherscan.

---

## 6. Running the Frontend

```sh
cd frontend
npm start
```

Then, open your browser and go to `http://localhost:3000`.

---

## Troubleshooting

- If you encounter issues, ensure that your Node.js and npm versions are compatible.
- Check the terminal for error messages and stack traces.
- Ensure MetaMask is properly configured and connected to the right network.

---

## Resources

- [Hardhat Documentation](https://hardhat.org/getting-started/)
- [MetaMask Documentation](https://docs.metamask.io/guide/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/4.x/)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Inspired by the amazing Ethereum community and resources.
- Thanks to [OpenZeppelin](https://openzeppelin.com/) for their invaluable contracts and tools.

---
