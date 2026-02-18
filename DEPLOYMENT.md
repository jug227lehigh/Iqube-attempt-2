

## TokenQube Contract Deployment

This document relates to deploying the iQube protocol omni-chain smart contract using LayerZero. Read more about the protocol in [iQube_Core/README.md](README.md).

## iQube LayerZero Smart Contract Deployment

### Deployment Steps:

1. `pnpm compile`
2. `npx hardhat lz:deploy`
3. `npx hardhat lz:oapp:wire --oapp-config layerzero.config.ts`
4. Mint tokens (see tasks folder)
5. Send tokens (see tasks folder)

**Note**: Sometimes you need to be on a specific Hardhat version for LayerZero to work. Try versions 2.22.3 or 2.22.9.

## Useful Links
- [Homepage](https://layerzero.network)
- [Docs](https://docs.layerzero.network/)
- [Developers](https://layerzero.network/developers)

## ONFT721 Example

- [Quickstart](https://docs.layerzero.network/v2/developers/evm/onft721/quickstart)
- [Configuration](https://docs.layerzero.network/contracts/oapp-configuration)
- [Message Execution Options](https://docs.layerzero.network/contracts/options)
- [Endpoint Addresses](https://docs.layerzero.network/contracts/endpoint-addresses)

Template project for getting started with LayerZero's ONFT721 contract development.

⚠️ **This code is currently under audit and should not yet be used in production.**

## 1) Developing Contracts

### Installing Dependencies

We recommend using `pnpm` as a package manager:

```bash
pnpm install
```

### Compiling Contracts

This project supports both Hardhat and Forge compilation:

```bash
# Compile both
pnpm compile

# Or specific compilations
pnpm compile:forge
pnpm compile:hardhat
```

Optional `package.json` adjustment to remove Forge build:

```diff
- "compile": "$npm_execpath run compile:forge && $npm_execpath run compile:hardhat",
- "compile:forge": "forge build",
- "compile:hardhat": "hardhat compile",
+ "compile": "hardhat compile"
```

### Running Tests

```bash
# Run both test suites
pnpm test

# Or specific test suites
pnpm test:forge
pnpm test:hardhat
```

Optional `package.json` adjustment to remove Hardhat tests:

```diff
- "test": "$npm_execpath test:forge && $npm_execpath test:hardhat",
- "test:forge": "forge test",
- "test:hardhat": "$npm_execpath hardhat test"
+ "test": "forge test"
```

## 2) Deploying Contracts

### Set Up Deployer Wallet/Account

1. Rename `.env.example` to `.env`
2. Choose your preferred wallet setup:

```
MNEMONIC="test test test test test test test test test test test junk"
# OR
PRIVATE_KEY="0xabc...def"
```

3. Fund the address with native tokens for the target chains.

### Deploy Contracts

```bash
npx hardhat lz:deploy
```

Get more CLI argument information:

```bash
npx hardhat lz:deploy --help
```

By following these steps, you can focus on creating innovative omnichain solutions while minimizing cross-chain communication complexities.
