import { FIOSDK } from '@fioprotocol/fiosdk'
import fetch from 'node-fetch'

var action = 'regaddress'
var contract = 'fio.address'

const fetchJson = async (uri, opts = {}) => {
  let res = fetch(uri, opts)
  console.log(res)
  return res
}

const apiNode = 'https://test.fio.eosusa.io/v1/'
const privateKey = '5JtgYvCpUwJpFDLMKtwXx2rmjJUNnmNosFCUDcfiydHVWQR9m9p'
const publicKey = FIOSDK.derivedPublicKey(privateKey).publicKey
const account = FIOSDK.accountHash(publicKey).accountnm

var actionData = {
  fio_address: 'mayority1zz@regtest',
  owner_fio_public_key: publicKey,
  max_fee: 10000000000000,
  tpid: '',
  actor: account,
}

// Push transaction
const main = async () => {
  let user = new FIOSDK(privateKey, publicKey, apiNode, fetchJson)
  try {
    const result = await user.genericAction('pushTransaction', {
      action: action,
      account: contract,
      data: actionData,
    })
    console.log('Result: ', result)
  } catch (err) {
    console.log('Error: ', err)
    console.log('Fields: ', err.json.fields)
  }
}

main()
