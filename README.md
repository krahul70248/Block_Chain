# Blockchain coursework — Solidity & Web3

A learning repository containing small Ethereum smart-contract exercises and a wallet-connected web interface. These are coursework experiments, not deployed production financial services.

## Projects

| Exercise | Source | Concepts |
| --- | --- | --- |
| Simple Storage | [Solidity contract](getter_setter_assignment/getter_setter_contract/src/SimpleStorage.sol) | Read/write state, external functions, events |
| Storage frontend | [React application](getter_setter_assignment/front/) | Vite, React, ethers.js, browser wallet integration, transaction status and event handling |
| Lending and borrowing | [Solidity exercise](lci2023049_rahul_kumar/lending_borrowing.sol) | ETH collateral, ERC-20 transfers, borrowing and repayment, owner-controlled parameters |

## Local development

The contract exercise is organized as a [Foundry project](getter_setter_assignment/getter_setter_contract/). The frontend has its own Node.js dependencies and lockfile.

```bash
git clone https://github.com/krahul70248/Block_Chain.git
cd Block_Chain/getter_setter_assignment/front
npm ci
npm run dev
```

The frontend requires an explicit chain ID and contract address in its local environment configuration (see the frontend README). For experimentation, use a local development chain; do not send real funds. The SimpleStorage regression suite now covers the default state, overwrite, maximum value/reset and arbitrary uint256 round trips. Run `forge test -vv` from `getter_setter_assignment/getter_setter_contract`. [CI evidence](https://github.com/krahul70248/Block_Chain/actions/runs/48768485971): four tests passed, including 256 fuzz cases.

## Scope

This repository is an educational record of Solidity and Web3 experimentation. The lending exercise is unaudited, assumes simplified collateral valuation, and is not suitable for real assets or production use. No live deployment or lending-contract security audit is claimed here.

For my current applied AI and full-stack projects, see [VidSense AI](https://github.com/krahul70248/VidSense-AI) and [BizPilot AI](https://github.com/krahul70248/BizPilot-AI).
