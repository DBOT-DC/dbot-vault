# Dogechain Technical Research Findings
**Subagent 2: Technical Deep Diver**
**Date:** 2026-03-26
**Focus:** Technical Architecture, Protocol Specifications, Development Activity, Infrastructure

---

## Sources Found

1. **Dogechain Documentation** - https://docs.dogechain.dog/
   - Overview: https://docs.dogechain.dog/docs/overview
   - Architecture: https://docs.dogechain.dog/docs/architecture/overview
   - PoS Staking: https://docs.dogechain.dog/docs/consensus/pos-stake-unstake
   - PoS Concepts: https://docs.dogechain.dog/docs/consensus/pos-concepts
   - Local Setup: https://docs.dogechain.dog/docs/get-started/set-up-ibft-locally
   - Installation: https://docs.dogechain.dog/docs/get-started/installation
   - JSON-RPC: https://docs.dogechain.dog/docs/working-with-node/query-json-rpc

2. **GitHub Organizations**
   - Main Repo: https://github.com/dogechain-lab/dogechain
   - Dogechain Smart Chain (DBSC): https://github.com/dogechain-lab/dbsc
   - Dogechain Contracts: https://github.com/dogechain-lab (org)
   - Blockscout Explorer: https://github.com/dogechain-lab/blockscout
   - Snapshots: https://github.com/dogechain-lab/dogechain-snapshots

3. **Official Website** - https://dogechain.dog/

---

## Key Findings

### 1. Technical Architecture and Design

#### Core Architecture
Dogechain is built as a **modular and extensible framework** for Ethereum-compatible blockchain networks. The project forked from **Polygon's Polygon Edge** (now just Polygon).

**Layered Architecture:**
- **Networking Layer:** Uses libp2p for peer-to-peer communication
  - Modular, extensible, and fast
  - Supports bootnode discovery via multiaddr format
- **Consensus Layer:** Pluggable consensus algorithms
  - IBFT PoA (Proof of Authority)
  - IBFT PoS (Proof of Stake)
- **Blockchain Layer:** Central coordinator of the system
- **State Layer:** State transition logic
- **JSON-RPC Layer:** API layer for dApp developers
- **TxPool Layer:** Transaction pool (linked to multiple entry points)
- **GRPC Layer:** Operator interaction interface

#### Two Client Implementations

**Original Dogechain (Polygon Edge fork):**
- Go-based blockchain framework
- Apache License 2.0
- Focus on IBFT consensus (PoA/PoS)
- Lighter weight, designed for custom blockchain deployment

**Dogechain Smart Chain - DBSC (BSC fork):**
- Also Go-based
- Forked from BNB Chain (BSC)
- Licensed under LGPL-3.0 (library) / GPL-3.0 (binaries)
- Uses **Proof of Staked Authority (PoSA)** consensus
- 4 validators with PoSA
- Shorter block time, lower fees
- **Native token is DOGE** (Dogecoin)
- 2TB SSD required for mainnet full node

#### Network Configuration

| Network | ChainID | RPC Endpoint | Explorer |
|---------|---------|--------------|----------|
| Mainnet | 2000 | https://rpc.dogechain.dog | https://explorer.dogechain.dog |
| Testnet | 568 | https://rpc-testnet.dogechain.dog | https://explorer-testnet.dogechain.dog |
| Devnet | 668 | https://rpc-devnet.dogechain.dog | https://explorer-devnet.dogechain.dog |

---

### 2. Protocol Specifications

#### Consensus Mechanisms

**IBFT (Istanbul Byzantine Fault Tolerant)**
- Based on Ethereum's IBFT proposal (EIP-650)
- Minimum 4 validators for BFT guarantee
- 1 node can fail, 3 remaining function normally
- Single node cluster possible (no BFT guarantee)

**IBFT PoA (Proof of Authority)**
- Validators pre-selected in genesis
- Validator keys generated via `dogechain secrets init`
- No staking mechanism

**IBFT PoS (Proof of Stake)**
- Validators selected based on stake
- **Staking Threshold:** 10,000,000 DC
- Default stake amount: 1,000,000 DC
- No limit on number of validators
- Epoch-based validator set updates

#### Block Production

- **Block Time:** ~2 seconds
- **Default Block Gas Limit:** 5,242,880
- **Epoch Size:** Default 100,000 blocks (configurable)
- **Epoch Duration:** ~55.5 hours at default settings

#### Smart Contract

**ValidatorSet Contract:**
- Pre-deployed at: `0x0000000000000000000000000000000000001001`
- Staking interface at genesis block
- No EVM needed for pre-deployment (state modification during genesis)
- Allows stake/unstake operations
- fetches latest validator set during epoch blocks

#### RPC Configuration

- **Default RPC Port Pattern:** 
  - GRPC: 10000, 20000, 30000, 40000 (per node)
  - libp2p: 10001, 20001, 30001, 40001 (per node)
  - JSON-RPC: 10002, 20002, 30002, 40002 (per node)

#### Genesis Parameters

```go
DefaultChainID = 2000
DefaultPremineBalance = "0x3635C9ADC5DEA00000" // ~10^24 wei
GenesisGasUsed = 458752
GenesisGasLimit = 5242880
```

---

### 3. Development Activity

#### GitHub Organization: dogechain-lab

**Main Repositories:**

| Repository | Language | License | Description |
|------------|----------|---------|-------------|
| dogechain | Go | Apache-2.0 | Main blockchain framework (Polygon Edge fork) |
| dbsc | Go | LGPL-3.0/GPL-3.0 | Dogechain Smart Chain (BSC fork) |
| blockscout | Elixir | GPL-3.0 | Blockchain explorer |
| dogechain-docs | JavaScript | MIT | Documentation |
| dogechain-snapshots | - | MIT | Mainnet snapshots |
| safe-deployments | TypeScript | MIT | Safe contract deployments |
| graph-node | Rust | Apache-2.0 | The Graph indexing protocol |
| go-ethereum | Go | LGPL-3.0 | Ethereum Go implementation |
| fastrlp | Go | Apache-2.0 | Fast RLP serialization |
| leveldb-tools | Go | MIT | LevelDB utilities |

**Activity Status (from last fetch):**
- dogechain: Last updated Nov 1, 2023
- dogechain-docs: Last updated Jan 16, 2026
- dogechain-snapshots: Last updated Sep 12, 2024
- blockscout: Last updated Jul 3, 2023
- dbsc: Active development (releases page accessible)

**Note:** The dogechain-lab/dogechain repo appears relatively dormant (last update 2023), while dogechain-lab/dbsc appears more active with regular releases.

---

### 4. Infrastructure and Tooling

#### Node Types

1. **Validator Nodes**
   - Participate in consensus
   - Can propose and validate blocks
   - Run with `--seal` flag

2. **Non-Validator Nodes**
   - Sync latest blocks from validators
   - No block production participation
   - Command: `dogechain server` without `--seal`

#### Installation Methods

**Pre-built Binaries:**
- V2 releases via GitHub Releases
- Cross-compiled AMD64/ARM64 for Darwin and Linux

**Building from Source:**
- Requires Go >= 1.19 (for dogechain)
- Requires Go >= 1.18 (for dbsc)
- Requires C compiler

#### CLI Tools

| Command | Description |
|---------|-------------|
| `dogechain secrets init` | Initialize validator keys |
| `dogechain genesis` | Generate genesis file |
| `dogechain server` | Run node |
| `dogechain txpool` | Transaction pool operations |

#### Networking

- **Protocol:** libp2p
- **Bootnode Discovery:** Multiaddr format `/ip4/<ip>/tcp/<port>/p2p/<node_id>`
- **At least 1 bootnode required** for network discovery
- Multiple bootnodes recommended for resilience

#### Storage Requirements

**DBSC Full Node (Mainnet):**
- 2 TB SSD minimum
- gp3, 8k IOPS, 250 MB/s throughput
- Read latency critical

**DBSC Full Node (Testnet):**
- 500 GB storage
- 4 cores CPU, 8 GB RAM

#### JSON-RPC API

Standard Ethereum JSON-RPC endpoints:
- eth_getBalance
- eth_sendTransaction
- txpool_add (Dogechain specific extension)

#### Development Tools

- **Hardhat** for smart contract development
- **Geth** compatible APIs
- **Web3.js** compatible
- **ethers.js** compatible

---

## Technical Details

### Fork History

1. **Original Dogechain** forked from **Polygon Edge** (now Polygon)
   - Polygon was formerly Polygon (previously Matic)
   - Polygon Edge rebranded to just Polygon

2. **Dogechain Smart Chain (DBSC)** forked from **BNB Chain (BSC)**
   - Binance Smart Chain rebranded to BNB Chain
   - Brings EVM compatibility and BSC ecosystem

### PoS Implementation Details

**Epoch Block Logic:**
- Epoch blocks contain no transactions
- Triggered at end of each epoch (e.g., block 50, 100, 150...)
- Nodes query ValidatorSet contract for latest validator set
- Validator set updated for subsequent epoch

**Staking Flow:**
1. Address calls `stake()` on ValidatorSet contract
2. Value must be >= 10,000,000 DC threshold
3. If >= 1,000,000 DC staked, address becomes validator
4. Validator status active from next epoch
5. Unstaking removes all staked funds at once

### Hardware Recommendations

**For DBSC Mainnet Validator:**
- 2 TB NVMe SSD
- 8+ cores CPU
- 16+ GB RAM
- High IOPS critical for state syncing

---

## Summary

Dogechain is an Ethereum-compatible blockchain ecosystem consisting of two major client implementations: the original framework (forked from Polygon Edge) using IBFT consensus, and the newer Dogechain Smart Chain (DBSC) forked from BNB Chain using Proof of Staked Authority. The network operates on ChainID 2000 with ~2 second block times and supports standard Ethereum tooling. Development activity shows the DBSC client (dbsc) being actively maintained while the original Polygon Edge-based implementation appears less active. Infrastructure includes libp2p networking, gRPC operator interfaces, JSON-RPC APIs, and a validator set smart contract pre-deployed at 0x0000000000000000000000000000000000001001 for PoS staking with a 10M DC threshold.

---

*Research completed by Subagent 2: Technical Deep Diver*
*For Dogechain Ecosystem Q1 2026 Research Project*
