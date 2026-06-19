# Blockchain To-Do List
## *Decentralized Task Management for Web 3.0*

Every todo is an NFT. Every completion requires a DAO vote. Every missed deadline liquidates your staked ETH.

### Architecture
```
User → Smart Contract → Validator Nodes → DAO Vote → Block Reward → Todo Completed
```

### Usage
```bash
# Add task (gas fees apply)
node index.js add "Buy milk" --stake 1ETH

# Complete task (requires 66% DAO approval)
node index.js complete <task-hash>

# View portfolio
node index.js portfolio
```

### Gas Fees
| Action | Gas | Time |
|--------|-----|------|
| Add "Buy milk" | 0.5 ETH | 3 hours |
| Complete task | 2 ETH | 7 days (voting period) |
| Delete task | impossible | immutable ledger |
