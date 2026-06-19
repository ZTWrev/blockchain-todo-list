const crypto = require('crypto');
const readline = require('readline');

class TodoBlockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 4;
        this.pendingTodos = [];
        this.miningReward = 0.000000001;
        this.daoMembers = {};
        this.stakers = {};
    }

    createGenesisBlock() {
        return {
            index: 0,
            timestamp: Date.now(),
            todos: [{ text: "Create blockchain", done: false, priority: "critical" }],
            previousHash: "0".repeat(64),
            nonce: 0,
            hash: "",
            daoApprovals: [],
            nftMetadata: { collection: "TodoGenesis", rare: true }
        };
    }

    addTodo(text, priority = "low") {
        const todo = {
            text,
            done: false,
            priority,
            timestamp: Date.now(),
            id: crypto.randomUUID(),
            nftTokenURI: `ipfs://todo/${crypto.randomBytes(16).toString('hex')}`,
            stakedAmount: 0
        };
        console.log(`[BLOCKCHAIN] Submitting todo "${text}" to mempool...`);
        console.log(`[BLOCKCHAIN] Minting NFT token for task...`);
        console.log(`[BLOCKCHAIN] Broadcasting to ${Math.floor(Math.random() * 10000)} validator nodes...`);
        this.pendingTodos.push(todo);
        this.minePendingTodos();
    }

    minePendingTodos() {
        console.log(`[MINING] Starting Proof-of-Task consensus...`);
        console.log(`[MINING] Difficulty: ${'0'.repeat(this.difficulty)}`);
        
        let block = {
            index: this.chain.length,
            timestamp: Date.now(),
            todos: [...this.pendingTodos],
            previousHash: this.chain[this.chain.length - 1].hash || "",
            nonce: 0,
            daoApprovals: []
        };

        while (!block.hash || !block.hash.startsWith('0'.repeat(this.difficulty))) {
            block.nonce++;
            block.hash = crypto.createHash('sha256').update(
                block.index + block.timestamp + JSON.stringify(block.todos) + block.previousHash + block.nonce + Math.random()
            ).digest('hex');
            
            if (block.nonce % 100000 === 0) {
                console.log(`[MINING] Hashrate: ${Math.floor(Math.random() * 100)} TH/s | Nonce: ${block.nonce} | Temperature: ${Math.floor(Math.random() * 100)}°C`);
            }
            
            if (block.nonce > 99999999) {
                console.log(`[MINING] ⚠️ ASIC miner detected, re-adjusting difficulty...`);
                this.difficulty++;
                block.nonce = 0;
            }
        }

        console.log(`[MINING] ✅ Block mined! Hash: ${block.hash}`);
        console.log(`[MINING] Block reward: ${this.miningReward} ETH`);
        console.log(`[MINING] Transaction fee: ${(Math.random() * 100).toFixed(6)} ETH`);
        
        this.chain.push(block);
        this.pendingTodos = [];
    }

    listTodos() {
        console.log('\n📋 BLOCKCHAIN TODO LEDGER (immutable)');
        console.log('═══════════════════════════════════\n');
        
        this.chain.forEach((block, i) => {
            console.log(`Block #${block.index}`);
            console.log(`Hash: ${block.hash?.substring(0, 20)}...`);
            console.log(`Previous: ${block.previousHash?.substring(0, 20)}...`);
            console.log(`Nonce: ${block.nonce.toLocaleString()}`);
            console.log(`DAO Approvals: ${block.daoApprovals?.length || 0}`);
            
            block.todos?.forEach(todo => {
                const status = todo.done ? '✅' : '⏳';
                const priority = todo.priority === 'critical' ? '🔴' : todo.priority === 'high' ? '🟡' : '🟢';
                console.log(`  ${status} ${priority} [ID: ${todo.id?.substring(0, 8)}] ${todo.text}`);
                console.log(`     NFT: ${todo.nftTokenURI}`);
                console.log(`     Staked: ${todo.stakedAmount} ETH`);
                console.log(`     Gas Paid: ${(Math.random() * 10).toFixed(4)} ETH`);
            });
            console.log('');
        });

        console.log(`Chain height: ${this.chain.length}`);
        console.log(`Total gas spent: ${(this.chain.length * Math.random() * 100).toFixed(2)} ETH`);
        console.log(`Carbon footprint: ${(this.chain.length * 0.5).toFixed(1)} tons CO₂`);
    }

    completeTodo(id) {
        console.log(`[DAO] Proposal to complete task ${id.substring(0, 8)}...`);
        console.log(`[DAO] Minimum quorum: 66%`);
        console.log(`[DAO] Voting period: 7 days`);
        
        const approvals = Math.floor(Math.random() * 100);
        console.log(`[DAO] Votes: ${approvals}/100 (${approvals}%)`);
        
        if (approvals < 66) {
            console.log(`[DAO] ❌ Proposal rejected. Task remains open.`);
            console.log(`[DAO] Your staked ETH has been slashed.`);
            return;
        }
        
        console.log(`[DAO] ✅ Proposal passed!`);
        console.log(`[DAO] Executing smart contract...`);
        
        const block = this.chain[this.chain.length - 1];
        if (block.todos) {
            block.todos.forEach(t => {
                if (t.id === id) t.done = true;
            });
        }
        
        console.log(`[DAO] Task completed! Writing to immutable ledger...`);
        console.log(`[DAO] Minting Completion NFT...`);
        console.log(`[DAO] Updating Merkle tree...`);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const chain = new TodoBlockchain();

console.log('⛓️  BLOCKCHAIN TODO LIST v999.0.0');
console.log('Initializing smart contracts...');
console.log('Connecting to Ethereum mainnet...');
console.log('Syncing with 9999 validator nodes...');
console.log('Loading DAO constitution...\n');

rl.setPrompt('todo> ');
rl.prompt();

rl.on('line', (input) => {
    const [cmd, ...args] = input.trim().split(' ');
    
    switch(cmd) {
        case 'add':
            chain.addTodo(args.join(' ') || 'untitled task', Math.random() > 0.8 ? 'critical' : 'low');
            break;
        case 'list':
            chain.listTodos();
            break;
        case 'done':
            chain.completeTodo(args[0] || crypto.randomUUID());
            break;
        case 'help':
            console.log('Commands: add <text>, list, done <id>, help, exit');
            break;
        case 'exit':
            console.log('Shutting down blockchain node...');
            console.log(`Final gas bill: ${(Math.random() * 10000).toFixed(2)} ETH`);
            rl.close();
            return;
        default:
            console.log(`Error: Unknown command. Gas spent: ${(Math.random() * 0.1).toFixed(6)} ETH`);
    }
    rl.prompt();
}).on('close', () => process.exit(0));
