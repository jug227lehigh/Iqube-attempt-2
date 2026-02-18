import axios from 'axios'
import pkg from 'fio-wallet'

const { FIOWallet } = pkg

class MetaKeepService {
  static CreateWallet = async () => {
    try {
      const appId = process.env.METAKEEP_KEY
      const user = { email: 'dele@metame.com' }
      const wallet = new FIOWallet({
        appId,
        user,
        env: 'DEVELOPMENT',
      })

      console.log(wallet)
      return wallet
    } catch (error) {
      if (error?.response?.data) {
        throw error?.response?.data
      } else {
        throw error
      }
    }
  }

  static MapAddresses = async () => {
    try {
      const fioWallet = new FIOWallet({
        appId: process.env.METAKEEP_KEY,
        user: {
          email: 'dele@metame.com',
        },
      })

      await fioWallet.mapHandle('williams@regtest', [
        {
          chain: 'ETH',
          address: '0xb0a48CF9697c032b3f06858645b95EDb50EEC139',
        },
      ])
    } catch (error) {
      return error
    }
  }

  // map polygon address to fio handle
}

export default MetaKeepService
