import { task } from "hardhat/config";
import { createGetHreByEid, createProviderFactory, getEidForNetworkName } from "@layerzerolabs/devtools-evm-hardhat";

// this function is used in all tasks to grab the ONFT contract for act upon
export async function getONFTContract(taskArgs, ethers) {
    const eid = getEidForNetworkName(taskArgs.networkName); // Get network environment ID
    const environmentFactory = createGetHreByEid();
    const providerFactory = createProviderFactory(environmentFactory);
    const signer = (await providerFactory(eid)).getSigner();
  
    // Attach to the ONFT contract
    const onftContractFactory = await ethers.getContractFactory(
      "iQubeToken",
      signer
    );
    const onft = onftContractFactory.attach(taskArgs.contract);
    return { onft, signer };
}

/*
By default, getEmits reads from the first block (genesis) so you have to specify a block to start from.

npx hardhat onft:getEmits \
--contract <contract to read emits from> \
--network-name <contract network> \
--start-block <which block to start from>
*/
task(
  "onft:getEmits",
  "Fetch and decode the emitted BeforePayload and EncodedPayload events"
)
  .addParam("contract", "The ONFT contract address")
  .addParam("networkName", "The network name where the contract is deployed")
  .addOptionalParam(
    "startBlock",
    "The block number to start searching from",
    0,
    types.int
  )
  .addOptionalParam(
    "endBlock",
    "The block number to stop searching at",
    "latest",
    types.string
  )
  .setAction(async (taskArgs, { ethers }) => {
    const { contract, networkName, startBlock, endBlock } = taskArgs;

    // Load the custom RPC URL for the given network
    const rpcUrl = "https://polygon-amoy-bor-rpc.publicnode.com";
    const provider = new ethers.providers.JsonRpcProvider(rpcUrl);

    // Load the ONFT contract
    const onftContractFactory = await ethers.getContractFactory("iQubeToken");
    const onft = onftContractFactory.attach(contract).connect(provider);

    // Get the current block number if 'latest' is specified
    const latestBlock =
      endBlock === "latest"
        ? await provider.getBlockNumber()
        : parseInt(endBlock);
    const blockRangeLimit = 5000;

    let currentStartBlock = startBlock;
    let currentEndBlock = Math.min(
      currentStartBlock + blockRangeLimit,
      latestBlock
    );

    // Loop through the block range in chunks
    while (currentStartBlock <= latestBlock) {
      console.log(
        `Fetching events from block ${currentStartBlock} to ${currentEndBlock}...`
      );

      try {
        // Fetch all events in this block range
        const events = await onft.queryFilter(
          {},
          currentStartBlock,
          currentEndBlock
        );

        // Print and decode all events
        events.forEach((event) => {
          console.log(`Event: ${event.event}`);
          console.log(`Args: ${JSON.stringify(event.args)}`);

          // Check if the event is BeforePayload, EncodedPayload, DebugLog, or any other event
          if (event.event === "BeforePayload") {
            const { tokenId, uri, encryptionKey } = event.args;
            console.log(
              `BeforePayload Event - Token ID: ${tokenId}, URI: ${uri}, Encryption Key: ${encryptionKey}`
            );
          } else if (event.event === "EncodedPayload") {
            const { tokenId, uri, encryptionKey, payload } = event.args;
            console.log(
              `EncodedPayload Event - Token ID: ${tokenId}, URI: ${uri}, Encryption Key: ${encryptionKey}`
            );

            // Decode the payload
            const decodedPayload = ethers.utils.defaultAbiCoder.decode(
              ["uint256", "string", "string"],
              payload
            );
            console.log(
              `Decoded Payload: Token ID: ${decodedPayload[0]}, URI: ${decodedPayload[1]}, Encryption Key: ${decodedPayload[2]}`
            );
          } else if (event.event === "DebugLog") {
            const { message } = event.args;
            console.log(`DebugLog Event: ${message}`);
          } else {
            // Print other events with their arguments
            console.log(
              `Other Event - ${event.event}: ${JSON.stringify(event.args)}`
            );
          }
        });
      } catch (error) {
        console.error(
          `Error fetching events from block range ${currentStartBlock} to ${currentEndBlock}:`,
          error
        );
        break;
      }

      currentStartBlock = currentEndBlock + 1;
      currentEndBlock = Math.min(
        currentStartBlock + blockRangeLimit,
        latestBlock
      );
    }

    console.log(`Completed fetching events.`);
  }
);

/*
npx hardhat onft:getTokenData \
--contract <contract token is on> \
--token-id <token ID> \
--network-name <network name>
*/
task(
  "onft:getTokenData",
  "Get the token URI and encryption key for a given token ID"
)
  .addParam("contract", "The ONFT contract address")
  .addParam("tokenId", "The token ID to retrieve the data for")
  .addParam("networkName", "The network name where the contract is deployed")
  .setAction(async (taskArgs: { tokenId: any; }, { ethers }: any) => {
    const { onft } = await getONFTContract(taskArgs, ethers);

    try {
      const tokenURI = await onft.tokenURI(taskArgs.tokenId);
      const encryptionKey = await onft.getEncryptionKey(taskArgs.tokenId);
      console.log(
        `Token ID: ${taskArgs.tokenId}, URI: ${tokenURI}, Encryption Key: ${encryptionKey}`
      );
    } catch (error) {
      console.error("Error fetching token data:", error);
    }
  }
);
// module.exports = {};
