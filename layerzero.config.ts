import { EndpointId } from '@layerzerolabs/lz-definitions'
import { ExecutorOptionType } from '@layerzerolabs/lz-v2-utilities'

import type { OAppEdgeConfig, OAppOmniGraphHardhat, OmniPointHardhat } from '@layerzerolabs/toolbox-hardhat'

const amoyContract: OmniPointHardhat = {
    eid: EndpointId.AMOY_V2_TESTNET,
    contractName: 'iQubeToken',
}

const arbitrumContract: OmniPointHardhat = {
    eid: EndpointId.ARBSEP_V2_TESTNET,
    contractName: 'iQubeToken',
}

const auroraContract: OmniPointHardhat = {
    eid: EndpointId.AURORA_V2_TESTNET,
    contractName: 'iQubeToken',
}

const fujiContract: OmniPointHardhat = {
    eid: EndpointId.AVALANCHE_V2_TESTNET,
    contractName: 'iQubeToken',
}

const zkpolygonContract: OmniPointHardhat = {
    eid: EndpointId.ZKPOLYGONSEP_V2_TESTNET,
    contractName: 'iQubeToken',
}

const DEFAULT_EDGE_CONFIG: OAppEdgeConfig = {
    enforcedOptions: [
        {
            msgType: 1,
            optionType: ExecutorOptionType.LZ_RECEIVE,
            gas: 1_000_000,
            value: 0,
        },
        {
            msgType: 2,
            optionType: ExecutorOptionType.COMPOSE,
            index: 0,
            gas: 1_000_000,
            value: 0,
        },
        {
            msgType: 2,
            optionType: ExecutorOptionType.LZ_RECEIVE,
            gas: 1_000_000,
            value: 0,
        },
    ],
}

const config: OAppOmniGraphHardhat = {
    contracts: [
        {
            contract: amoyContract,
        },
        {
            contract: arbitrumContract,
        },
        {
            contract: auroraContract,
        },
        {
            contract: fujiContract,
        },
        {
            contract: zkpolygonContract,
        },

    ],
    connections: [
        ///////////// Amoy ////////////
        // Arbitrum Sepolia
        {
            from: amoyContract,
            to: arbitrumContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Aurora
        {
            from: amoyContract,
            to: auroraContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Cardona
        {
            from: amoyContract,
            to: zkpolygonContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Fuji
        {
            from: amoyContract,
            to: fujiContract,
            config: DEFAULT_EDGE_CONFIG,
        },


        //////// Arbitrum Sepolia ////////
        // Amoy
        {
            from: arbitrumContract,
            to: amoyContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Aurora
        {
            from: arbitrumContract,
            to: auroraContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Cardona
        {
            from: arbitrumContract,
            to: zkpolygonContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Fuji
        {
            from: arbitrumContract,
            to: fujiContract,
            config: DEFAULT_EDGE_CONFIG,
        },


        ///////////// Aurora ////////////
        // Amoy
        {
            from: auroraContract,
            to: amoyContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Arbitrum Sepolia
        {
            from: auroraContract,
            to: arbitrumContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Cardona
        {
            from: auroraContract,
            to: zkpolygonContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Fuji
        {
            from: auroraContract,
            to: fujiContract,
            config: DEFAULT_EDGE_CONFIG,
        },


        ///////////// Cardona ////////////
        // Amoy
        {
            from: zkpolygonContract,
            to: amoyContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Arbitrum Sepolia
        {
            from: zkpolygonContract,
            to: arbitrumContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Aurora
        {
            from: zkpolygonContract,
            to: auroraContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Fuji
        {
            from: zkpolygonContract,
            to: fujiContract,
            config: DEFAULT_EDGE_CONFIG,
        },


        ///////////// Fuji ////////////
        // Amoy
        {
            from: fujiContract,
            to: amoyContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Arbitrum Sepolia
        {
            from: fujiContract,
            to: arbitrumContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Aurora
        {
            from: fujiContract,
            to: auroraContract,
            config: DEFAULT_EDGE_CONFIG,
        },
        // Cardona
        {
            from: fujiContract,
            to: zkpolygonContract,
            config: DEFAULT_EDGE_CONFIG,
        },
    ],
}

export default config
