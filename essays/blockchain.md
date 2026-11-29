---
layout: article
title: "How to Write Your Own Blockchain"
description: After I failed to find a good guide on how to implement a blockchain from scratch, despite an abundance of literature, I ended up writing my own.
author: Tom Lauwaerts
date: 2026-09-22
language: English
ail: 2
---

The surest way to truly understand a technology like blockchain is still to code your own implementation.
This is a journey I undertook last spring, and now I am writing up what I learned.
While reading this guide will never give you the same insight and understanding gained by the blood, sweat, and tears of implementing it yourself—I do hope that it can help you on that journey.

The results of my labours is my blockchain for research named **Dunsinane**.[^1] You can check it out on [GitHub](https://github.com/tolauwae/dunsinane).

[^1]: After the hill from the Scottish play.

## The Blockchain as P2P Network

In essence, a blockchain is a distributed datastructure shared by a network of peers (nodes), also refered to as a ledger.
The ledger is a chain of blocks each containing a number of grouped transactions.
Different nodes can append _transactions_ to this shared ledger in such a way that it is always consistently replicated, has no central coordination, and is append-only.
As we implement our blockchain we will follow the transactions through the entire _"append"_ process.

Nodes in the blockchain network can perform various roles.
Typically, nodes are differentiated into three classes; _full nodes_, _light nodes_, and _miner nodes_.
Depending on the implementation nodes can be divided into even more variations, such as archival nodes, validator nodes, master nodes, etc.

Full nodes are critical to the blockchain algorithm.
These nodes usually store the entire history of the ledger from the _genesis block_ to the latest block.
Full nodes may also construct and propose new blocks, however, not all full nodes are _block proposers_.
Maintaining a copy of the entire ledger allows full nodes to trust no external sources, and validate everything themselves.
This trustless constraint is essential to the idea of the blockchain.

As the name suggests, light nodes are more lightweight versions of full nodes designed for speed and efficiency.
They only keep a limited piece of the ledger, usually only the block headers.
Block headers carry commitments to the block data, along with consensus proof or seal and authentication data that a verifier must check; they do not inherently establish validity.
The actual transaction data must be provided by full nodes.
This means that light nodes are not fully trustless, they are forced to trust full nodes for the transaction data.

Finally, the miner nodes are responsible for validating transactions and generating new blocks for the ledger.
These nodes perform the work in the _proof of work_ consensus algorithm.
In order to validate and mine these nodes also need to keep a full copy of the ledger, so they are full nodes with additional capabilities.

### Implementation: nodes {.collapsible}

In our Rust implementation we only have two types of nodes, full and light.

```rust
pub enum NodeMode { Full, Light, }
```

Participating full nodes use the configured `Consensus` implementation.
Its `Consensus::mine` method works on a candidate block whose transactions have already been selected and validated, preparing its consensus-specific fields.
Blocks with invalid transactions are rejected outright, and peers must still verify the completed proposal themselves.
Later in this post I will introduce this abstraction and show implementations for both _proof of work_ and _proof of authority_.

Constructing candidate blocks is a separate responsibility from mining, the full nodes that function as _block proposers_ implement the `BlockProposer` trait.

```rust
pub trait BlockProposer { /* More on this later. */ }
```

## Coordination between Peers

To understand how the nodes and the miners work, we need to look at how transactions are generated and grouped into blocks.
In practices, transactions are often generated and signed by user applications (clients), before being sent to a single node.
For simplicities sake, we leave out the clients in this story and assume all full nodes (including miners) can generate and sign new transactions.
Transactions are cryptographically signed so they cannot be altered after creation.

Unconfirmed transactions are kept in a local cache on the node called the _mempool_.[^2]
In blockchain literature the mempool is often used to denote all currently pending transactions in the network.
To avoid confusion, we will refer to this as the _global mempool_.

[^2]: The _mempool_ is short for the _memory pool_.

### Memory pools

Remember we are working with an asynchronous network, and nodes need to broadcast new transactions through this network.
Since a blockchain has no central coordination mechanism, this presents a serious coordination challenge.
Specifically there are many local mempools that can each have a different view of the global mempool.

Blockchains permits these inconsistent views among nodes, only the ledger has to be consistent.
This allows mempools to continuously accumulate pending transactions without worrying about coordination.
This in turn provides _block proposers_ a steady stream of pending transactions from which to choose when creating a new block.

How nodes manage the life cycle of their own mempool is important when implementing a blockchain.
I have found that three responsibilities are sufficient to implement a workable _mempool policy_.

<figure id="fig-mempool-policy">
    <ul>
        <li> <b>admittance:</b> whether to admit transactions to the mempool</li>
        <li> <b>ordering:</b> in what order to add new transactions to the mempool</li>
        <li> <b>maintainance:</b> how to reduce the mempool size</li>
    </ul>
    <figcaption>The three responsibilities of any mempool policy.</figcaption>
</figure>

### Implementation: Mempools {.collapsible}

::: info TL;DR
To implement mempools you need to maintain a list of transactions and define how to deal with _admittance_, _transaction order_, and _pool maintainance_ (see [Figure](#fig-mempool-policy)).
:::

While the idea of a local transaction cache is a simple one, there is a lot of machinery connected to mempools.
Firstly, they need to broadcast records to peers.
Secondly, mempools cannot hold infinite records, therefore nodes need to have an admission policy and lifecycle rules. 
Many of the details here are very nitty gritty, but they can have an impact on the selected transactions and their ordering in mined blocks.

For Dunsinane we keep things simple.
Each full node maintains a mempool, which all have the same basic operations.
A mempool only contains a vector of mempool entries.

```rust
pub struct Mempool {
    transactions: Vec<MempoolEntry>,
}

pub struct MempoolEntry {
    pub transaction: TransactionKind,
    pub inserted_at: u64,
}
```

The basic operations of a mempool are: `insert`, `replace`, and `is_full`.

```rust
impl Mempool {
    fn is_full(&self) { ... }

    fn len(&self) -> usize { ... }

    fn insert(
        &mut self,
        index: usize,
        transaction: TransactionKind) { ... }
    
    fn replace(
        &mut self,
        Vec<MempoolEntry>) { ... }
}
```

Each node manages their mempool directly.
How they do this is abstracted into a MempoolPolicy, which corresponds to the responsiblities outlined in [Figure](#fig-mempool-policy).
This allows dunsinane to easily add more complex policies, or benchmarking and comparing different policies.

In Rust we codefy these responsibilities as three methods in the `MempoolPolicy` trait: `admit`, `order`, and `maintain`.
Each method receives the mempool and any additionally needed arguments.

```rust
pub trait MempoolPolicy {
    fn admit(
        &self,
        mempool: &Mempool,
        transaction: &TransactionKind,
    ) -> bool;
    
    fn maintain(
        &mut self,
        mempool: &mut Mempool,
        contex: &NodeContext,
    ) -> Vec<MempoolEntry>;
    
    fn order(
        &self,
        mempool: &Mempool,
        transaction: &TransactionKind,
        context: &NodeContext,
    ) -> usize;
}
```

The `admit` method receives a transaction and returns a boolean with it's decision whether to admit it to the mempool.
Transactions are of the `TransactionKind` type since we will have multiple types of transactions, more on that later.

The `maintain` method receives a `NodeContext` object that contains context information relevant to the maintainance operation.
It returns the new cleaned up transaction list as a vector.

The `order` method receives the new transaction to add, together with the `NodeContext`.
It returns the index at which the transaction should be inserted into the mempool.
This allows the node to preserve the ordering defined by the policy without rebuilding the entire transaction vector.

```rust
self.mempool.insert(
    self.mempool_policy.order(
        &self.mempool, 
        transaction, 
        &self.context,
    ),
    transaction
);
```

As you can see, the managing of the mempool in a node is decoupled from the policy.
This allows us to easily change or extend the policy without needing to touch the node's internal code.

### Implementation: Remove Stale Policy {.collapsible}

Now as an example, the simplest mempool policy is to simply accept all incoming transactions, keep transactions in the order they arrive, and remove stale transactions.
In Dunsinane this looks as follows.

We first define the policy struct with its possible configuration parameters.
In this example we can only configure the age at which a transaction becomes stale.

```rust
pub struct RemoveStale {
    pub max_age: u64,
}
```

The `admit` method is trivial since it always returns true unless the mempool is full.
It simply returns `!mempool.is_full()`.

Similarly the `order` function is straightforward: it returns `mempool.len()` as the insertion index, appending the transaction and preserving arrival order.

The `maintain` function simply calculates a cutoff timestamp based on the `max_age`, and filters out transactions beyond this cutoff.

```rust
impl MempoolPolicy for RemoveStale {
    /* ... */

    fn maintain(
        &mut self,
        mempool: &mut Mempool,
        current_time: u64,
    ) -> Vec<MempoolEntry> {
        let cutoff = current_time.saturating_sub(self.max_age);  // [!code focus]

        std::mem::take(&mut mempool.transactions)                // [!code focus]
            .into_iter()                                         // [!code focus]
            .filter(|entry| entry.inserted_at >= cutoff)         // [!code focus]
            .collect()                                           // [!code focus]
    }

    /* ... */
}
```

As you can imagine, the mempool policy can greatly impact the performance of a blockchain.
More on this at the end of this article.

### Implementation: Transactions {.collapsible}

Now in all of this we have left out the details for transactions.
Classically, transactions in blockchains are transfers of value between accounts.
However, today smartcontracts represent an important part of blockchain technology.
Interactions with these smart contracts present a new type of transactions.

In Dunsinane, we have three kinds of transactions on the chain: a transfer, contract creation, and method call on a contract.
We group all these kinds of transactions under a single sum type[^3]: `TransactionKind`.

[^3]: An idiomatic Rust pattern to model polymorphism, also called tagged unions.

```rust
pub enum TransactionKind {
    Transfer(Transfer),
    Contract(Contract),
    ContractCall(ContractCall),
}
```

General methods for transactions are defined under the `Transaction` trait.
For each kind needs to implement this trait as well as the the `From<T>` trait for the `TransactionKind`.
For simplicity we will focus on transfers for now.

Remember blockchain is in essence a replicated ledger that records transactions between different accounts.
Accounts are typically called wallets in the blockchain ecosystem and each have a unique address.
So a transfer moves a certain amount of a currency from the owners address to the recipients.

As we mentioned before, when creating a transaction the owner also signs it using their own private key.
At it's core signing works as follows.
The owner creates a cryptographic hash of the transaction's content and signs that hash using their private key.
The resulting signature is included in the transaction so anyone can recompute the cryptographic hash and verify the signature using the owner's public key.
This simple setup gives transactions three very important cryptographic properties.

<figure id="fig-transaction-props">
    <ul>
        <li> <b>integrity:</b> altering the signed transaction invalidates its signature</li>
        <li> <b>proof of ownership:</b> a valid signature demonstrates control of the corresponding private key for the signed transaction</li>
        <li> <b>non-repudiation:</b> the signature provides evidence linking the signed transaction to that key, assuming the private key has not been compromised</li>
    </ul>
    <figcaption>The cryptographic properties of transactions in a blockchain.</figcaption>
</figure>

Concluding that the signer owns or is authorised to spend from the claimed address also requires correctly binding the public key to that address.
A valid signature alone does not establish that binding.

In the implementation, the `Transfer` struct is pretty straightforward.[^4]

[^4]: Some readers may wonder why there isn't a nonce here. In our implementation there is indeed a nonce, but we omit it here for clarity.

```rust
pub struct Transfer {
    owner: Address,
    recipient: Address,
    amount: u64,
    signature: Signature,
    public_key: PublicKey,
}
```

The three typical operations on any transaction are **(1)** computing its hash, **(2)** retrieving the owner's address, and **(3)** validating its fields and signature.
These operations are not specific to transfers.
In other words our generic `Transaction` trait has to support the following methods.

```rust
pub trait Transaction {
    fn owner(&self) -> &Address;

    fn validate(&self) -> Result<()>;

    fn hash(&self) -> Hash;
}
```

The owner and hash functions are self-explanatory.
The validate function returns a `std::result` rather than a boolean value since the validation can fail for different reasons, and this type allows us to return different kinds of errors. 

Now that we have a good understanding of transactions and mempools, we can finally have a peak at the engine behind every blockchain: the consensus algorithm.
We will start with the construction of blocks.

## The Blocks in Blockchain

Let us quickly reiterate what a consensus algorithm is for exactly.
In our distributed trustless blockchain network, there are many nodes with each their own mempool.
While there are many mempools, the goal is for peers to converge on a canonical branch of the replicated ledger; technically valid competing branches can exist temporarily.
New transactions that want to be appended to this ledger are broadcast through the network.
Every mempool can have a slightly different view of all currently pending transactions.
This inconsistency forms a huge problem when the ledger clearly has to remain consistent—we have a classic coordination problem.

### The Block Proposer Election Problem

In essence a blockchain resolves the coordination problem by having certain peers, called _block proposers_, create candidate blocks.
Candidate blocks are broadcast into the network.
Multiple proposals can be locally valid, even when they extend the same parent block.
The protocol's ordering or fork-choice rule determines which branch becomes canonical, rather than validity alone selecting exactly one proposer.
Choosing who may propose the next block is often described as the _leader election problem_.

A blockchain network reaches a consensus in the leader election in a trustless way without direct coordination.
There are many different consensus algorithm to solve the leader election problem.
For instance, in the classic proof of work the leader is elected based on compute power.

Regardless of the consensus algorithm deployed, the leader election starts with the construction of new candidate blocks.

### Block Construction

At a steady pace[^5], block proposer nodes select a number of transactions from the mempool based on certain selection criteria and bundle them into a new candidate block.

[^5]: More on this later.

Just like transactions, blocks need to be cryptographically hashed.
Not just for signing, but many consensus algorithms require this too.
Additionally, we often want to check whether a transaction is part of a block.
For large collections, straight hashing makes this far too inefficient since it demands recomputing the entire hash from all transactions.
To solve this problem blocks use a tailored datastructure called a _Merkle tree_.

A Merkle tree organises the transactions into the leaves of a tree.
Every other node in the tree is the hash of its children, all the way to the root.
The root hash commits to all the ordered transaction leaves.
A full verifier recomputes the root from all transactions and compares it with the header's root.
An inclusion proof instead checks one transaction's leaf-to-root path using the sibling hashes along that path; it does not validate every transaction in the block.

A block then contains a header with its merkle root, the proposer's public key, and the signature of the block.
These fields let _light nodes_ check header-level rules and transaction inclusion proofs, but do not let them fully validate all transactions without the block data.
Blocks are chained on the ledger so we also need to know what the previous block is, even for candidates.
The header therefore also includes the hash of the previous block.

The header also includes a _nonce_ value.
In proof of work, this is a mutable search input, often a counter, that miners alter to try different header hashes.
It need not be random, globally unique, or used only once: our mining loop starts at zero for each candidate block.

The proposer first finalizes the consensus-specific fields, including the nonce, then signs or seals the proposal and broadcasts it.
In Dunsinane the signature covers the signable header fields and is then attached as authentication metadata; it does not sign itself.

The full block additionally contains the list of transactions alongside the header.

<figure id="fig-block-structure">
<svg class="block-structure" viewBox="150 90 970 500" role="img" aria-label="Block structure">
  <!-- Header backgrounds -->
  <rect class="maroon" x="180" y="120" width="260" height="100"/>
  <rect class="maroon" x="440" y="120" width="260" height="100"/>
  <rect class="maroon" x="700" y="120" width="260" height="100"/>
  <rect class="green" x="180" y="220" width="390" height="100"/>
  <rect class="green" x="570" y="220" width="390" height="100"/>
  <!-- Main block -->
  <rect class="box" x="180" y="120" width="780" height="380"/>
  <!-- Header divisions -->
  <line class="divider" x1="180" y1="220" x2="960" y2="220"/>
  <line class="divider" x1="180" y1="320" x2="960" y2="320"/>
  <line class="divider" x1="440" y1="120" x2="440" y2="220"/>
  <line class="divider" x1="700" y1="120" x2="700" y2="220"/>
  <line class="divider" x1="570" y1="220" x2="570" y2="320"/>
  <!-- Labels -->
  <text class="label small" x="310" y="170">Merkle root</text>
  <text class="label small" x="570" y="170">Previous hash</text>
  <text class="label small" x="830" y="170">Nonce</text>
  <text class="label small" x="375" y="270">Signature</text>
  <text class="label small" x="765" y="270">Proposer's public key</text>
  <text class="label small" x="570" y="410">Transactions</text>
  <!-- Side labels -->
  <foreignObject x="973" y="198" width="147" height="44">
    <div xmlns="http://www.w3.org/1999/xhtml" class="marker">header</div>
  </foreignObject>
  <foreignObject x="973" y="388" width="147" height="44">
    <div xmlns="http://www.w3.org/1999/xhtml" class="marker">data</div>
  </foreignObject>
</svg>
<figcaption>Block structure in Dunsinane. Red shows commitments and the nonce used in the consensus calculation. Green shows authentication metadata: the proposer's public key and a signature computed over the signable header fields once consensus-specific fields are finalized, before broadcast and peer acceptance.</figcaption>
</figure>

Dunsinane requires the proposer's signature regardless of the deployed algorithm, though not all blockchains require this step.
On receiving the proposal, peers verify the signature or seal, commitments, transactions, and consensus rules before accepting it as a valid proposal.
The proposer's signature authenticates the signed header; it does not establish transaction validity or network agreement.
Acceptance as locally valid is separate from choosing the canonical branch.

### Implementation: Blocks {.collapsible}

The implementation of blocks in Dunsinane is straightforward.
The struct implements exactly the structure shown in [Figure](#fig-block-structure).

```rust
pub struct BlockHeader {
    pub merkle_root: Hash,
    pub signature: Signature,
    pub proposer: PublicKey,
    pub nonce: u64,
    pub previous: Hash,
}

pub struct Block {
    pub header: BlockHeader,
    pub transactions: Vec<TransactionKind>,
}
```

We further implement a few utility functions that help when implementing the consensus algorithms.
These includes hashing the block header, or validating the correct structure of the block.

```rust
impl Block {
    pub fn validate(&self) -> Result<()> { ... }

    pub fn compute_header_hash(&self) -> &Hash { ... }
}
```

## The Engine: the Consensus Algorithm

So far in the life cycle of our transaction, they have been broadcast through a P2P network where they waited in mempools to be selected by _block proposer_ nodes.
At this point the transaction has been grouped into a candidate block with a load of other transactions.
Next, the network uses it's specific consensus algorithm to choose which candidate block is appended to the chain.

### The Goal: Validation and Agreement

Peers first check whether a proposal satisfies the transaction, block, and consensus rules.
This local validity check is separate from the network's choice of a canonical branch.
In PoW, miners can produce simultaneous valid blocks extending the same parent, creating temporary forks as different peers receive them.
A fork-choice rule, together with propagation of blocks and continued mining, supports eventual convergence under the protocol's network and security assumptions; it does not guarantee exactly one valid winner at every height.

There are many different consensus algorithms, you have probably heard of many of these; proof of work, proof of authority, proof of stake, proof of history, and so on.
Let's look at the original to understand how they work.

### Proof of Work

The classical consensus algorithm is called _Proof of Work_ (PoW).
Proof of work was proposed as a basis for consensus in the infamous Bitcoin white paper by Satoshi Nakamoto.[^6]
It remains the consensus algorithm used by bitcoin today.

[^6]: The idea goes back to the '93 work by Cynthia Dwork and Moni Naor, and the _Hashcash_ idea of Adam Back from '97. Until the term PoW was coined by Markus Jakobsson and Ari Juels in '99.

In PoW leaders are elected based on computational power.
This is where _miner_ nodes come in.
Miner nodes attempt to find a valid proof for a candidate block in return for a monetary reward (in bitcoin or another cryptocurrency).
They solve a cryptographic puzzle whose solution is cheap for peers to check but requires computational work to find on average.

The cryptographic puzzle is where the _nonce_ value in the block header comes in.
To produce a valid PoW proposal in our simplified model, a miner must provide a block with a hash that starts with at least a specific number of leading zero bits.
This number is the network's _difficulty_ target.
Miners try to find such a hash by tweaking the nonce value in the block header.
In other words, mining is a race between peers to find a nonce value that meets the network's difficulty.

Why is this proof of work?
The proof relies on the strength of the cryptographic hash function.
The output of such a hash function is impossible to predict, hence miners must find the satisfactory nonce value by trial and error.
At a sufficiently high difficulty, miners expect to test billions of nonce values before finding a solution.
A valid solution proves that the hash meets the target, not an exact count of attempts: a miner can get lucky.
Peers still validate the rest of the block, and fork choice determines which valid branch they follow; receiving a block first does not make it permanently canonical.

This is a simplified version.
In Bitcoin for instance the difficulty setting works slightly differently and is automatically raised or lowered every two weeks.
The simple version works well enough for our purposes.
Ignoring a few details, this is precisely how PoW is implemented in Dunsinane.

### Implementation: Proof of Work {.collapsible}

Consensus in Dunsinane is modeled as a simple trait with only two functions: `validate_block` to check local block validity, and `mine` to prepare consensus-specific fields, such as finding a valid PoW nonce.
These operations do not themselves express the network's fork-choice rule.

```rust
pub trait Consensus: Send + Sync + ConsensusRules {
    fn mine(&self, block: &mut Block) -> Result<()>;

    fn validate_block(&self, block: &Block) -> Result<()> {
        block.validate()?;
        self.validate_consensus_rules(block)
    }
}

pub trait ConsensusRules {
    fn validate_consensus_rules(&self, block: &Block) -> Result<()>;
}
```

The block validation is the same for all consensus implementations, since each can implement their specific rules using the `ConsensusRules` trait.
Validation is then merely the checking of those rules against a structurally valid block.

The mining strategy of Dunsinane nodes is very simple.
A node simply starts from 0 and increments the nonce by one until the hash matches the set difficulty.

```rust
impl Consensus for ProofOfWork {
    fn mine(&self, block: &mut Block) -> Result<()> {
        let mut nonce = 0u64;
        loop {
            block.header.nonce = nonce;
            let hash = block.compute_header_hash();
            if self.meets_difficulty(&hash) {
                return Ok(());
            }
            nonce += 1;
        }
    }
}
```

In the PoW implementation, Dunsinane uses single SHA-256 hashing, and the default difficulty is set very low at 16.
Checking whether the hash meets the difficulty is very simple.
The SHA-256 hash is an array of 32 bytes.
Using some Rust twiddling we can easily count the leading zeros and compare it to the difficulty treshold.

```rust
impl ProofOfWork {
    fn meets_difficulty(&self, hash: &Hash) -> bool {
        hash.iter()
            .position(|&byte| byte != 0)
            .map_or(256, |i| i as u32 * 8 + hash[i].leading_zeros())
            >= self.difficulty
    }
}
```

### Proof of Authority

_Proof of Authority_ (PoA) breaks with many of the assumptions of blockchains.
In PoA leader election is based on the reputation and authority of block proposers.
The network is no longer purely trustless peer-to-peer.
In fact the _validators_ authorised to built and validate blocks are often appointed by a centralised authority.
This breaks the entirely decentralised constraint at the core of many blockchains.

By breaking with these assumptions PoA is freed from many constraints and can achieve comparatively fast _block time_.
Block time measures the average time of a network to validate the next block in the chain.
It is a standard way to measure blockchain efficiency.
Therefore, PoA can present a good trade-off between centralisation and efficiency.
In fact it is actively used by quite a number of blockchains.

In Dunsinane, the PoA algorithm is used as a simple placeholder algorithm.
Its non-competitive mining step keeps the nonce at zero, but this does not establish authority.
Before accepting a proposal, peers must check that its signature or seal is valid and that its authenticated proposer belongs to the configured authority set, as well as checking the transactions and other block rules.
Multiple valid authority proposals still require the protocol's ordering or fork-choice behavior; arrival order alone is not proof of authority.

### Implementation: Proof of Authority {.collapsible}

The following function shows only the mining portion of preparing a PoA proposal for sealing: it deterministically sets the nonce to zero and succeeds.
Proposal signing and peer verification of the signature or seal and authority-set membership are separate requirements, not implemented by this function.

```rust
impl Consensus for ProofOfAuthority {
    fn mine(&self, block: &mut Block) -> Result<()> {
        // PoA doesn't require mining; just set a deterministic nonce
        block.set_nonce(0);
        Ok(())
    }
}
```
 
##  What's Next?

This post took a lot longer to write then I imagined.
It became a lot longer as well.
If you made it this far, thank you.
I would like to have included a section on smartcontracts, but that will now get it's own post.
