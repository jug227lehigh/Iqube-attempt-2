import fioprotocol from "@api/fioprotocol";

export enum CHAINCODES {
 MATIC = "MATIC", //polygon
 ETH = "ETH", //ethereum
 // ... there is more, https://github.com/fioprotocol/fips/blob/master/data/chains.md
}

export enum TOKENCODES {}
//https://github.com/fioprotocol/fips/blob/master/data/tokens.md

class FioServices {
 getMappedAddress = async (
  fioHandle: string,
  chainCode: string,
  tokenCode: string,
 ) => {
  try {
   //    fioprotocol
   //     .get_pub_address({
   //      fio_address: fioHandle,
   //      chain_code: chainCode,
   //      token_code: tokenCode,
   //     })
   //     .then(({ data }) => console.log(data))
   //     .catch((err) => console.error(err));
  } catch (error) {
   throw error;
  }
 };

 /**
  * fio_handle, user's handle
  * public address, address to be mapped
  * chainCode : e.g. MATIC from the enums => defaults to matic
  * tokencode : NFT's code default QNFT
  */

 mapAddressToHandle = async (
  fio_handle: string,
  publicAddress: string,
  chainCode = CHAINCODES.MATIC,
  tokenCode = "QNFT",
 ) => {
  try {
   const params = {
    fio_address: fio_handle,
    actor: "dele@knyt", // You should replace this with the actual actor value
    max_fee: 10000000000000,
    tpid: "",
    public_addresses: [
     {
      chain_code: chainCode,
      token_code: tokenCode,
      public_address: publicAddress,
     },
    ],
   };

   console.log(params);
   const response = await fioprotocol.add_pub_address(params);
   return response.data;
  } catch (error) {
   throw error;
  }
 };
}

export default FioServices;
