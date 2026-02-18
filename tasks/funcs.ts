import { task } from "hardhat/config";
import { getEidForNetworkName } from "@layerzerolabs/devtools-evm-hardhat";
import { getONFTContract } from './helper_funcs';

/*
npx hardhat onft:mint_initial \
--contract <address of iQubes contract on minting chain> \
--to <mint to address> \
--uri <URI> \
--encryption-key <encryption key> \
--network-name <minting testnet name>
*/
task("onft:mint", "Mint a new ONFT token using mintQube")
  .addParam("contract", "The ONFT contract address")
  .addParam("to", "The recipient address")
  .addParam("uri", "The metadata URI for the token")
  .addParam("encryptionKey", "The encryption key for the token")
  .addParam("networkName", "The network name where the contract is deployed") // Changed from 'network' to 'networkName'
  .setAction(async (taskArgs: { networkName: any; contract: any; to: any; uri: any; encryptionKey: any; }, { ethers }: any) => {
    const { onft, signer } = await getONFTContract(
      { networkName: taskArgs.networkName, contract: taskArgs.contract },
      ethers
    );

    const mintTx = await onft.mintQube(
      taskArgs.to,
      taskArgs.uri,
      taskArgs.encryptionKey,
      {
        gasLimit: 3000000,
      }
    );
    await mintTx.wait();
    console.log(
      `Token minted to ${taskArgs.to} with URI: ${taskArgs.uri} and encryption key: ${taskArgs.encryptionKey}. \nTx hash: ${mintTx.hash}`
    );
  }
);

/*
npx hardhat onft:mint_initial \
--contract <address of iQubes contract on minting chain> \
--to <mint to address> \
--uri <URI> \
--encryption-key <encryption key> \
--quantity <amount of tokens to mint> \
--network-name <minting testnet name>
*/
task("onft:mint_initial", "Mint a specified number of ONFT tokens")
  .addParam("contract", "The ONFT contract address")
  .addParam("to", "The recipient address")
  .addParam("uri", "The metadata URI for the token")
  .addParam("encryptionKey", "The encryption key for the token")
  .addParam("quantity", "The number of tokens to mint") // Number of tokens to mint
  .addParam("networkName", "The network name where the contract is deployed")
  .setAction(async (taskArgs: { networkName: any; contract: any; quantity: number; to: any; uri: any; encryptionKey: any; }, { ethers }: any) => {
    const { onft, signer } = await getONFTContract(
      { networkName: taskArgs.networkName, contract: taskArgs.contract },
      ethers
    );

    // Loop to mint the specified quantity of tokens, starting with token ID 1
    for (let i = 1; i <= taskArgs.quantity; i++) {
      const mintTx = await onft.mintQube(
        taskArgs.to,
        taskArgs.uri,
        taskArgs.encryptionKey,
        // {
        //   gasLimit: 3000000,
        // }
      );
      await mintTx.wait();
      console.log(
        `Token with ID ${i} minted to ${taskArgs.to}. \nTx hash: ${mintTx.hash}`
      );
    }
  }
);

/*
npx hardhat onft:quote_send \
--contract-a <address of iQubes contract on some chain> \
--contract-b <recipient address on whatever chain> \
--network-a <contract-a network> \
--network-b <contract-b network> \
--token-id <NFT ID to send>
*/
task("onft:quote_send", "Send an ONFT from one network to another using LayerZero technology")
  .addParam("contractA", "ONFT contract address on network A")
  .addParam("contractB", "ONFT contract address on network B")
  .addParam("networkA", "Name of network A")
  .addParam("networkB", "Name of network B")
  .addParam("tokenId", "The token ID of the ONFT to transfer")
  .setAction(async (taskArgs: { networkA: any; contractA: any; tokenId: any; networkB: any; contractB: any; }, { ethers }: any) => {
    const { onft, signer } = await getONFTContract(
      { networkName: taskArgs.networkA, contract: taskArgs.contractA },
      ethers
    );

    // Call tokenURI and getEncryptionKey from the contractA on networkA
    const tokenURI = await onft.tokenURI(taskArgs.tokenId);
    const encryptionKey = await onft.getEncryptionKey(taskArgs.tokenId);

    const composeMsg = ethers.utils.defaultAbiCoder.encode(
      ["string", "string"], 
      [tokenURI, encryptionKey]
    );
    
    const sendParam = {
      dstEid: getEidForNetworkName(taskArgs.networkB), // Destination network ID (network B)
      to: ethers.utils.hexZeroPad(taskArgs.contractB, 32), // address to mint to on network B
      tokenId: taskArgs.tokenId, // ONFT token ID
      extraOptions: "0x",
      composeMsg: composeMsg, // composed message
      onftCmd: "0x",
    };

    // Estimate the fee for the transfer
    const [nativeFee] = await onft.quoteSend(sendParam, false);

    console.log(`Native fee: ${ethers.utils.formatEther(nativeFee)}`);
  }
);

/*
npx hardhat onft:send \
--contract-a <address of iQubes contract on some chain> \
--contract-b <recipient address on whatever chain> \
--network-a <contract-a network> \
--network-b <contract-b network> \
--token-id <NFT ID to send>
*/
task("onft:send", "Send ONFT cross-chain using lzsend")
  .addParam("contractA", "The source ONFT contract address")
  .addParam("contractB", "The destination ONFT contract address")
  .addParam("networkA", "The source network")
  .addParam("networkB", "The destination network")
  .addParam("tokenId", "The token ID")
  .setAction(async (taskArgs: { networkA: any; contractA: any; tokenId: any; networkB: any; contractB: any; }, { ethers }: any) => {
    const { onft, signer } = await getONFTContract(
      { networkName: taskArgs.networkA, contract: taskArgs.contractA },
      ethers
    );

    // Call tokenURI and getEncryptionKey from the contractA on networkA
    const tokenURI = await onft.tokenURI(taskArgs.tokenId);
    const encryptionKey = await onft.getEncryptionKey(taskArgs.tokenId);

    // console.log(`Token URI: ${tokenURI}`);
    // console.log(`Encryption Key: ${encryptionKey}`);

    const composeMsg = ethers.utils.defaultAbiCoder.encode(
      ["string", "string"], 
      [tokenURI, encryptionKey]
    );
    
    const sendParam = {
      dstEid: getEidForNetworkName(taskArgs.networkB), // Destination network ID (network B)
      to: ethers.utils.hexZeroPad(taskArgs.contractB, 32), // address to mint to on network B
      tokenId: taskArgs.tokenId, // ONFT token ID
      extraOptions: "0x",
      composeMsg: composeMsg, // composed message
      onftCmd: "0x",
    };

    // Estimate the fee for the transfer
    const [nativeFee] = await onft.quoteSend(sendParam, false);
    console.log(`Native fee: ${ethers.utils.formatEther(nativeFee)}`);

    const sender = await signer.getAddress();
    console.log(
      `Transferring ONFT with token ID ${taskArgs.tokenId} from network ${taskArgs.networkA} to ${taskArgs.networkB}. Sender: ${sender}.`
    );

    // Execute the ONFT transfer using lzsend
    try {
      const tx = await onft.send(
        sendParam,
        { nativeFee, lzTokenFee: 0 }, // Messaging fee object
        await signer.getAddress(), // Refund address
        { value: nativeFee, gasLimit: 1_000_000 } // Payable options
      );
      console.log(
        `Tx initiated: https://testnet.layerzeroscan.com/tx/${tx.hash}`
      );
      // const receipt = await tx.wait();
      // console.log(
      //   `Mined in block: ${receipt.blockNumber}, Status: ${receipt.status}`
      // );
      // console.log("Gas used for this transaction:", receipt.gasUsed.toString());

      // // Print any events emitted during the transaction
      // receipt.events.forEach((event) => {
      //   console.log(`Event ${event.event}:`, event.args);
      // });
    } catch (error) {
      console.error("Error sending ONFT:", error);
    }
  }
);

/*
to send an NFT from the contract itself to a user wallet. 
npx hardhat onft:sendToUser \
--contract <contract owning the NFT> \
--recipient <recipient> \
--network-name <network name> \
--token-id <NFT ID>
*/
task("onft:sendToUser", "Send an ONFT from the contract to a user")
  .addParam("contract", "ONFT contract address")
  .addParam("recipient", "Recipient address (user)")
  .addParam("networkName", "The name of the network")
  .addParam("tokenId", "The token ID of the ONFT to transfer")
  .setAction(async (taskArgs: { tokenId: any; recipient: any; }, { ethers }: any) => {
    const { onft } = await getONFTContract(taskArgs, ethers);

    console.log(
      `Sending ONFT with token ID ${taskArgs.tokenId} to ${taskArgs.recipient}`
    );
    try {
      const tx = await onft.transferNFT(taskArgs.recipient, taskArgs.tokenId, {
        gasLimit: 3_000_000,
      });
      console.log(`Tx initiated: ${tx.hash}`);
      await tx.wait();
      console.log(`ONFT sent to ${taskArgs.recipient} successfully.`);
    } catch (error) {
      console.error("Error sending ONFT:", error);
    }
  }
);
