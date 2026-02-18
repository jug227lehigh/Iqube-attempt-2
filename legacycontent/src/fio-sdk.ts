// mayowa
//This script initiates the fio-sdk

import { FIOSDK } from "@fioprotocol/fiosdk";

const fetchJson = async (uri, opts = {}) => {
 let res = fetch(uri, opts);
 return res;
};

class FioPack {
 constructor(node) {
  this.privateKey = process.env.FIO_PRIVATE_KEY;
  this.publicKey = FIOSDK.derivedPublicKey(this.privateKey).publicKey;
  this.handle = process.env.FIO_PARENT_HANDLE;
  this.account = FIOSDK.accountHash(this.publicKey).accountnm;
  // =>  might add domain reg later
  this.node = node;
  this.sdk = new FIOSDK(this.privateKey, this.publicKey, node, fetchJson);
 }

 //=>  testnet : https://test.fio.eosusa.io/v1/
 //=>  mainnet : https://fio.eosusa.io/v1/

 RegisterAddress = async (fioAddress, wallet) => {
  try {
   console.log("Registering address");
   console.log(`fio add : ${fioAddress}`);
   console.log(`wallet : ${wallet}`);

   const actionData = {
    fio_address: fioAddress,
    owner_fio_public_key: wallet,
    max_fee: 10000000000000,
    tpid: "",
    actor: this.account,
   };

   const result = await this.sdk.genericAction("pushTransaction", {
    action: "regaddress",
    account: "fio.address",
    data: actionData,
   });

   console.log({ wallet, result });
   return { wallet, result, fioAddress };
  } catch (error) {
   if (error.json) {
    throw new Error(error.json.fields[0].error);
   }
   throw error;
  }
 };

 MapPublicAddress = async (fioAddress, publicAddress, chainCode, tokenCode) => {
  try {
   const result = await this.sdk.genericAction("addPublicAddresses", {
    fioAddress,
    publicAddresses: [
     {
      chain_code: chainCode,
      token_code: tokenCode,
      public_address: publicAddress,
     },
    ],
    maxFee: FIOSDK.Constants.defaultFee.addPublicAddress,
    tpid: "", // Optional
    technologyProviderId: "", // Optional
   });

   console.log(result);
   return result;
  } catch (error) {
   throw error;
  }
 };

 CreateFioAccount = async () => {
  try {
   console.log("Creating account...");
   const privateKey = await FIOSDK.createPrivateKeyMnemonic();
   const publicKey = FIOSDK.derivedPublicKey(privateKey.fioKey);

   console.log(privateKey);
   // return
   console.log({
    privateKey: privateKey.fioKey,
    wallet: publicKey.publicKey,
   });

   return { privateKey: privateKey.fioKey, wallet: publicKey.publicKey };
  } catch (error) {
   throw error;
  }
 };

 CreateFioAddress = async (fioAddress) => {
  try {
   const result = await this.sdk.genericAction("pushTransaction", {
    action: fioAddress,
    account: this.account,
    data: {
     fioAddress,
     ownerPublicKey: this.publicKey,
     maxFee: 10000000000000,
     tpid: "",
     actor: this.account,
    },
   });

   console.log(result);
   return result;
  } catch (error) {
   throw error;
  }
 };
}
export default FioPack;
