import { task } from "hardhat/config";
import { getEidForNetworkName } from "@layerzerolabs/devtools-evm-hardhat";
import { getONFTContract } from './helper_funcs';

// static functions help test out how a function will behave without actually executing the transaction

task("onft:staticSend", "Call a static version of the send function.")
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
    const [nativeFee] = await onft.callStatic.quoteSend(sendParam, false);
    console.log(`Native fee: ${ethers.utils.formatEther(nativeFee)}`);

    const sender = await signer.getAddress();
    console.log(
      `Transferring ONFT with token ID ${taskArgs.tokenId} from network ${taskArgs.networkA} to ${taskArgs.networkB}. Sender: ${sender}.`
    );

    // Execute the ONFT transfer using lzsend
    try {
      const result = await onft.callStatic.send(
        sendParam,
        { nativeFee, lzTokenFee: 0 }, // Messaging fee object
        await signer.getAddress(), // Refund address
        { value: nativeFee, gasLimit: 1_000_000 } // Payable options
      );
      console.log("Static call result:", result);
    } catch (error) {
      // Log the specific error details for better debugging
      console.error("Error during callStatic:", error);
      if (error.data) {
        console.error("Error Data:", error.data);
      }
      if (error.reason) {
        console.error("Revert Reason:", error.reason);
      }
    }
  }
);
