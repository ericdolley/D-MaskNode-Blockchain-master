# Blockchain React Application - Setup Guide

## Prerequisites

Please ensure the following are installed:

* Node.js (v20+ recommended)
* npm
* MetaMask browser extension
* Git

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/anwarattiq/D-MaskNode-Block-chain.git
cd blockchain-react
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Web3 Dependency (if required)

```bash
npm install web3
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## MetaMask Setup

1. Install MetaMask extension.
2. Create or import a wallet.
3. Switch to Sepolia Test Network.
4. Ensure the wallet contains Sepolia test ETH for transaction testing.

## Features

* Connect MetaMask wallet
* Display wallet address
* Display wallet balance
* Send ETH transactions on Sepolia Testnet
* View transaction hash after submission

## Testing Flow

1. Open the application.
2. Click **Connect MetaMask**.
3. Approve wallet connection.
4. Verify wallet address and balance are displayed.
5. Enter recipient wallet address.
6. Enter ETH amount.
7. Click **Send Transaction**.
8. Approve transaction in MetaMask.
9. Verify transaction hash is displayed.

## Technology Stack

* React (Vite)
* Web3.js
* MetaMask
* Sepolia Testnet
