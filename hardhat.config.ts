// Get the environment configuration from .env file
//
// To make use of automatic environment setup:
// - Duplicate .env.example file and name it .env
// - Fill in the environment variables
import 'dotenv/config'
import './tasks/funcs'
import './tasks/helper_funcs'
import './tasks/static_funcs'
import 'hardhat-deploy'
import 'hardhat-contract-sizer'
import 'hardhat-tracer'
import '@nomiclabs/hardhat-ethers'
import '@layerzerolabs/toolbox-hardhat'
import { HardhatUserConfig, HttpNetworkAccountsUserConfig } from 'hardhat/types'

import { EndpointId } from '@layerzerolabs/lz-definitions'

// Set your preferred authentication method
//
// If you prefer using a mnemonic, set a MNEMONIC environment variable
// to a valid mnemonic
const MNEMONIC = process.env.MNEMONIC

// If you prefer to be authenticated using a private key, set a PRIVATE_KEY environment variable
const PRIVATE_KEY = process.env.PRIVATE_KEY

const accounts: HttpNetworkAccountsUserConfig | undefined = MNEMONIC
    ? { mnemonic: MNEMONIC }
    : PRIVATE_KEY
      ? [PRIVATE_KEY]
      : undefined

if (accounts == null) {
    console.warn(
        'Could not find MNEMONIC or PRIVATE_KEY environment variables. It will not be possible to execute transactions in your example.'
    )
}

const config: HardhatUserConfig = {
    paths: {
        cache: 'cache/hardhat',
    },
    solidity: {
        compilers: [
            {
                version: '0.8.22',
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
        ],
    },
    networks: {
        // 'sepolia-testnet': {
        //     eid: EndpointId.SEPOLIA_V2_TESTNET,
        //     url: process.env.RPC_URL_SEPOLIA || 'https://rpc.sepolia.org/',
        //     accounts,
        // },
        'arbitrum-testnet': {
            eid: EndpointId.ARBSEP_V2_TESTNET,
            url: process.env.RPC_URL_ARBITRUM || 'https://endpoints.omniatech.io/v1/arbitrum/sepolia/public',
            accounts,
        },
        'avalanche-testnet': {
            eid: EndpointId.AVALANCHE_V2_TESTNET,
            url: process.env.RPC_URL_FUJI || 'https://endpoints.omniatech.io/v1/avax/fuji/public',
            accounts,
        },
        'amoy-testnet': {
            eid: EndpointId.AMOY_V2_TESTNET,
            url: process.env.RPC_URL_AMOY || 'https://polygon-amoy-bor-rpc.publicnode.com',
            accounts,
        },
        'aurora-testnet': {
            eid: EndpointId.AURORA_V2_TESTNET,
            url: process.env.RPC_URL_AURORA || 'https://endpoints.omniatech.io/v1/aurora/testnet/public',
            accounts,
        },
        'zkpolygon-testnet': {
            eid: EndpointId.ZKPOLYGONSEP_V2_TESTNET,
            url: process.env.RPC_URL_ZKPOLYGON || 'https://polygon-zkevm-cardona.blockpi.network/v1/rpc/public',
            accounts,
        },

        
        // 'hardhat': {
        //     forking: {
        //         url: `https://polygon-amoy.g.alchemy.com/v2/${process.env.ALCHEMY_API}`,
        //     },
        // },
    },
    namedAccounts: {
        deployer: {
            default: 0, // wallet address of index[0], of the mnemonic in .env
        },
    },
}

export default config
