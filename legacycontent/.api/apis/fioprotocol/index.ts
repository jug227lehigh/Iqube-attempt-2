import type * as types from './types';
import type { ConfigOptions, FetchResponse } from 'api/dist/core'
import Oas from 'oas';
import APICore from 'api/dist/core';
import definition from './openapi.json';

class SDK {
  spec: Oas;
  core: APICore;

  constructor() {
    this.spec = Oas.init(definition);
    this.core = new APICore(this.spec, 'fioprotocol/1.9 (api/6.1.2)');
  }

  /**
   * Optionally configure various options that the SDK allows.
   *
   * @param config Object of supported SDK options and toggles.
   * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
   * should be represented in milliseconds.
   */
  config(config: ConfigOptions) {
    this.core.setConfig(config);
  }

  /**
   * If the API you're using requires authentication you can supply the required credentials
   * through this method and the library will magically determine how they should be used
   * within your API request.
   *
   * With the exception of OpenID and MutualTLS, it supports all forms of authentication
   * supported by the OpenAPI specification.
   *
   * @example <caption>HTTP Basic auth</caption>
   * sdk.auth('username', 'password');
   *
   * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
   * sdk.auth('myBearerToken');
   *
   * @example <caption>API Keys</caption>
   * sdk.auth('myApiKey');
   *
   * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
   * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
   * @param values Your auth credentials for the API; can specify up to two strings or numbers.
   */
  auth(...values: string[] | number[]) {
    this.core.setAuth(...values);
    return this;
  }

  /**
   * If the API you're using offers alternate server URLs, and server variables, you can tell
   * the SDK which one to use with this method. To use it you can supply either one of the
   * server URLs that are contained within the OpenAPI definition (along with any server
   * variables), or you can pass it a fully qualified URL to use (that may or may not exist
   * within the OpenAPI definition).
   *
   * @example <caption>Server URL with server variables</caption>
   * sdk.server('https://{region}.api.example.com/{basePath}', {
   *   name: 'eu',
   *   basePath: 'v14',
   * });
   *
   * @example <caption>Fully qualified server URL</caption>
   * sdk.server('https://eu.api.example.com/v14');
   *
   * @param url Server URL
   * @param variables An object of variables to replace into the server URL.
   */
  server(url: string, variables = {}) {
    this.core.setServer(url, variables);
  }

  /**
   * This call maps the supplied public address on the supplied blockchain for the supplied
   * token to the supplied FIO Handle, so that it can be returned using
   * [/get_pub_address](/reference/get_pub_address).
   *
   * You may pass up to 5 public addresses in a single call. A maximum of 200 public
   * addresses may be mapped to a FIO Handle.
   *
   * By specifying "*" for the token code you can map all tokens for that chain to the same
   * address.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [FIO Handle Mapping Guide](/docs/fio-handle-mapping) form more information.
   *
   * If you choose to modify the mapping for `chain_code=FIO` & `token_code=FIO`, please
   * first read [Setting different encrypt
   * key](https://dev.fio.net/docs/encryption-in-fio-request-and-fio-data#setting-different-encrypt-key).
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **addaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=addaddress.js)
   *
   * @summary Map Public Address
   */
  add_pub_address(body: types.AddPubAddressBodyParam): Promise<FetchResponse<200, types.AddPubAddressResponse200>> {
    return this.core.fetch('/add_pub_address', 'post', body);
  }

  /**
   * This call removes the mapping of the supplied public address on the supplied blockchain
   * for the supplied token from the supplied FIO Handle, so that it will no longer be
   * returned using [/get_pub_address](/reference/get_pub_address).
   *
   * When \* is specified as token_code only that entry is removed. For example if the FIO
   * Handle is mapped to ETH-USDC and ETH-\* and the user removes ETH-* as a mapping,
   * ETH-USDC is retained.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [FIO Handle Mapping Guide](/docs/fio-handle-mapping) form more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **remaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=remaddress.js)
   *
   * @summary Remove Mapped Public Address
   */
  remove_pub_address(body: types.RemovePubAddressBodyParam): Promise<FetchResponse<200, types.RemovePubAddressResponse200>> {
    return this.core.fetch('/remove_pub_address', 'post', body);
  }

  /**
   * This call removes all public addresses mapped to the supplied FIO Handle.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [FIO Handle Mapping Guide](/docs/fio-handle-mapping) form more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **remalladdr**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=remalladdr.js)
   *
   * @summary Remove All Mapped Public Addresses
   */
  remove_all_pub_addresses(body: types.RemoveAllPubAddressesBodyParam): Promise<FetchResponse<200, types.RemoveAllPubAddressesResponse200>> {
    return this.core.fetch('/remove_all_pub_addresses', 'post', body);
  }

  /**
   * This call registers a new FIO Handle.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **regaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=addaddress.js)
   *
   * @summary Register
   */
  register_fio_address(body: types.RegisterFioAddressBodyParam): Promise<FetchResponse<200, types.RegisterFioAddressResponse200>> {
    return this.core.fetch('/register_fio_address', 'post', body);
  }

  /**
   * Registers FIO Domain and FIO Address in single transaction. This is an alternative to
   * using regdomain and then regaddress.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **regdomadd**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=regdomadd.js)
   *
   * @summary Register FIO Domain and Address
   */
  register_fio_domain_address(body: types.RegisterFioDomainAddressBodyParam): Promise<FetchResponse<200, types.RegisterFioDomainAddressResponse200>> {
    return this.core.fetch('/register_fio_domain_address', 'post', body);
  }

  /**
   * This call adds 100 [bundled transactions](/docs/on-chain-fees#bundled-transactions) to
   * the supplied FIO Handle. When bundles are purchased one or more sets of bundled
   * transactions are added to the existing count.
   *
   * The `actor` does not need to own the supplied FIO Handle.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **addbundles**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=addbundles.js)
   *
   * @summary Add Bundled Transactions
   */
  add_bundled_transactions(body: types.AddBundledTransactionsBodyParam): Promise<FetchResponse<200, types.AddBundledTransactionsResponse200>> {
    return this.core.fetch('/add_bundled_transactions', 'post', body);
  }

  /**
   * This call transfers ownership of the supplied FIO Handle to a new owner.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **xferaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=xferaddress.js)
   *
   * @summary Transfer Ownership
   */
  transfer_fio_address(body: types.TransferFioAddressBodyParam): Promise<FetchResponse<200, types.TransferFioAddressResponse200>> {
    return this.core.fetch('/transfer_fio_address', 'post', body);
  }

  /**
   * This call renews a FIO Handle. When a FIO Handle is renewed:
   * * 365 days are added to the current expiration date (not date when renewal is ran)
   * * A new bundle of transactions is added to the existing count.
   *
   * After [FIP-31](https://github.com/fioprotocol/fips/blob/master/fip-0031.md) was
   * implemented, FIO Handles no longer expire and are only burned if the FIO Domain they are
   * on expires. Therefore, this call now has the same effect as /add_budles.
   *
   * The `actor` does not need to own the supplied FIO Handle.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **renewaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=renewaddress.js)
   *
   * @summary Renew
   */
  renew_fio_address(body: types.RenewFioAddressBodyParam): Promise<FetchResponse<200, types.RenewFioAddressResponse200>> {
    return this.core.fetch('/renew_fio_address', 'post', body);
  }

  /**
   * This call burns (deletes) supplied FIO Handle.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **burnaddress**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=burnaddress.js)
   *
   * @summary Burn
   */
  burn_fio_address(body: types.BurnFioAddressBodyParam): Promise<FetchResponse<200, types.BurnFioAddressResponse200>> {
    return this.core.fetch('/burn_fio_address', 'post', body);
  }

  /**
   * This call registers a new FIO Domain.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **regdomain**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=regdomain.js)
   *
   * @summary Register FIO Domain
   */
  register_fio_domain(body: types.RegisterFioDomainBodyParam): Promise<FetchResponse<200, types.RegisterFioDomainResponse200>> {
    return this.core.fetch('/register_fio_domain', 'post', body);
  }

  /**
   * This call renews a FIO Domain and adds 365 days to its current expiration date.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * The `actor` does not need to own the supplied FIO Domain.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **renewdomain**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=renewdomain.js)
   *
   * @summary Renew FIO Domain
   */
  renew_fio_domain(body: types.RenewFioDomainBodyParam): Promise<FetchResponse<200, types.RenewFioDomainResponse200>> {
    return this.core.fetch('/renew_fio_domain', 'post', body);
  }

  /**
   * This call transfers ownership of the supplied FIO Domain to a new owner.
   *
   * The `actor` must own the supplied FIO Domain.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **xferdomain**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=xferdomain.js)
   *
   * @summary Transfer FIO Domain Ownership
   */
  transfer_fio_domain(body: types.TransferFioDomainBodyParam): Promise<FetchResponse<200, types.TransferFioDomainResponse200>> {
    return this.core.fetch('/transfer_fio_domain', 'post', body);
  }

  /**
   * This call sets the is_public switch on the supplied FIO Domain.
   *
   * By default all FIO Domains are non-public, meaning only the owner can register FIO
   * Crypto Handles (aka FIO Addresses) on that domain. Setting them to public allows anyone
   * to register a FIO Crypto Handle on that domain.
   *
   * The `actor` must own the supplied FIO Domain.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **setdomainpub**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=setdomainpub.js)
   *
   * @summary Set FIO Domain Public or Private
   */
  set_fio_domain_public(body: types.SetFioDomainPublicBodyParam): Promise<FetchResponse<200, types.SetFioDomainPublicResponse200>> {
    return this.core.fetch('/set_fio_domain_public', 'post', body);
  }

  /**
   * This action wraps FIO Domain to another chain.
   *
   * Currently, only Polygon chain is supported (chain_code: MATIC). When FIO Domains are
   * wrapped, they are first sent to an escrow contract on the FIO Chain. Next, a set of
   * oracles run by FIO Block Producers detect the wrapped domain and mint ERC-721 NFT to the
   * supplied Polygon public_address.
   *
   * See [Wrapped FIO Domain Guide](/docs/wrapped-fio-domain) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.oracle**
   * * name: **wrapdomain**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=wrapdomain.js)
   *
   * @summary Wrap FIO Domain
   */
  wrap_fio_domains(body: types.WrapFioDomainsBodyParam): Promise<FetchResponse<200, types.WrapFioDomainsResponse200>> {
    return this.core.fetch('/wrap_fio_domains', 'post', body);
  }

  /**
   * This call maps the supplied NFTs to the supplied FIO Handle, so that it can be returned
   * using [/get_nfts_fio_address](/reference/get_nfts_fio_address).It will allow anyone to
   * see which FIO Handle has mapped ("signed") a particular NFT.
   *
   * You may pass up to 3 public addresses in a single call. A maximum of 200 public
   * addresses may be mapped to a FIO Handle.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [NFT Signatures Guide](/docs/nft-signatures) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **addnft**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=addnft.js)
   *
   * @summary Map NFTs
   */
  add_nft(body: types.AddNftBodyParam): Promise<FetchResponse<200, types.AddNftResponse200>> {
    return this.core.fetch('/add_nft', 'post', body);
  }

  /**
   * This call removes the mapping of the supplied NFTs from the supplied FIO Handle, so that
   * it will no longer be returned using
   * [/get_nfts_fio_address](/reference/get_nfts_fio_address).
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [NFT Signatures Guide](/docs/nft-signatures) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **remnft**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=remnft.js)
   *
   * @summary Remove NFTs
   */
  remove_nft(body: types.RemoveNftBodyParam): Promise<FetchResponse<200, types.RemoveNftResponse200>> {
    return this.core.fetch('/remove_nft', 'post', body);
  }

  /**
   * This call removes all NFTs mapped to the supplied FIO Handle.
   *
   * The `actor` must own the supplied FIO Handle.
   *
   * See [NFT Signatures Guide](/docs/nft-signatures) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **remallnfts**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=remallnfts.js)
   *
   * @summary Remove All NFTs
   */
  remove_all_nfts(body: types.RemoveAllNftsBodyParam): Promise<FetchResponse<200, types.RemoveAllNftsResponse200>> {
    return this.core.fetch('/remove_all_nfts', 'post', body);
  }

  /**
   * This action transfers FIO Tokens to a supplied FIO Public Key.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.token**
   * * name: **trnsfiopubky**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=trnsfiopubky.js)
   *
   * @summary Transfer FIO Tokens
   */
  transfer_tokens_pub_key(body: types.TransferTokensPubKeyBodyParam): Promise<FetchResponse<200, types.TransferTokensPubKeyResponse200>> {
    return this.core.fetch('/transfer_tokens_pub_key', 'post', body);
  }

  /**
   * This action transfers locked FIO Tokens to a supplied FIO Public Key.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.token**
   * * name: **trnsloctoks**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=trnsloctoks.js)
   *
   * @summary Transfer Locked FIO Tokens
   */
  transfer_locked_tokens(body: types.TransferLockedTokensBodyParam): Promise<FetchResponse<200, types.TransferLockedTokensResponse200>> {
    return this.core.fetch('/transfer_locked_tokens', 'post', body);
  }

  /**
   * This action stakes FIO Tokens. User can stake any available FIO Token amount in their
   * account at any point in time. To stake, the account has to be voting for at least 1 BP
   * or proxying/auto-proxying. The auto-proxy can be acomplished in this action by passing a
   * TPID which is also a proxy.
   *
   * The FIO Tokens do not actually leave the user's account, but are instead "locked" and
   * cannot be spent until unstaked.
   *
   * When tokens are staked, they cannot be transferred, used to pay a FIO Chain fee, or
   * locked. Tokens that are Staked do count towards voting power of account.
   *
   * When user stakes FIO Tokens they "exchange" FIO Tokens for Staking Reward Points (SRPs)
   * at then current Rate of Exchange (ROE). SRP is not an actual token and cannot be
   * transferred. It simply acts as a representation of future staking rewards and is
   * attached to the account which is staking.
   *
   * See [Staking FIO Tokens Guide](/docs/fio-token#staking-fio-tokens) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.staking**
   * * name: **stakefio**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=stakefio.js)
   *
   * @summary Stake FIO Tokens
   */
  stake_fio_tokens(body: types.StakeFioTokensBodyParam): Promise<FetchResponse<200, types.StakeFioTokensResponse200>> {
    return this.core.fetch('/stake_fio_tokens', 'post', body);
  }

  /**
   * This action unstakes FIO Tokens. User can unstake any amount previously staked.
   *
   * When user unstakes FIO Tokens they "exchange" SRPs back into FIO Tokens at the current
   * Rate of Exchange. Since the ROE is likely to be higher at time of unstake, they will end
   * up with more FIO Tokens than originally staked.
   *
   * After FIO Tokens are unstaked, they remain locked for a period of 7 days. To check
   * exactly when they become available call [/get_locks](/reference/get_locks).
   *
   * See [Staking FIO Tokens Guide](/docs/fio-token#staking-fio-tokens) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.staking**
   * * name: **unstakefio**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=unstakefio.js)
   *
   * @summary Unstake FIO Tokens
   */
  unstake_fio_tokens(body: types.UnstakeFioTokensBodyParam): Promise<FetchResponse<200, types.UnstakeFioTokensResponse200>> {
    return this.core.fetch('/unstake_fio_tokens', 'post', body);
  }

  /**
   * This action wraps FIO Tokens to another chain.
   *
   * Currently, only Ethereum chain is supported (chain_code: ETH). When FIO Tokens are
   * wrapped, they are first sent to an escrow contract on the FIO Chain. Next, a set of
   * oracles run by FIO Block Producers detect the wrapped tokens and mint the equivalent
   * amount of WFIO to the supplied Ethereum public_address.
   *
   * See [Wrapped FIO Token Guide](/docs/wrapped-fio-token) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.oracle**
   * * name: **wraptokens**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=wraptokens.js)
   *
   * @summary Wrap FIO Tokens
   */
  wrap_fio_tokens(body: types.WrapFioTokensBodyParam): Promise<FetchResponse<200, types.WrapFioTokensResponse200>> {
    return this.core.fetch('/wrap_fio_tokens', 'post', body);
  }

  /**
   * This action burns FIO Tokens from account which executes this action. Once burned tokens
   * are removed from circulation.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.token**
   * * name: **retire**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=retire.js)
   *
   * @summary Retire FIO Tokens
   */
  retire_fio_tokens(body: types.RetireFioTokensBodyParam): Promise<FetchResponse<200, types.RetireFioTokensResponse200>> {
    return this.core.fetch('/retire_fio_tokens', 'post', body);
  }

  /**
   * This call creates new FIO Request.
   *
   * See [FIO Request Guide](/docs/fio-request) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.reqobt**
   * * name: **newfundsreq**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=newfundsreq.js)
   *
   * @summary New FIO Request
   */
  new_funds_request(body: types.NewFundsRequestBodyParam): Promise<FetchResponse<200, types.NewFundsRequestResponse200>> {
    return this.core.fetch('/new_funds_request', 'post', body);
  }

  /**
   * This call cancels FIO Request.
   *
   * See [FIO Request Guide](/docs/fio-request) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.reqobt**
   * * name: **cancelfndreq**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=cancelfndreq.js)
   *
   * @summary Cancel FIO Request
   */
  cancel_funds_request(body: types.CancelFundsRequestBodyParam): Promise<FetchResponse<200, types.CancelFundsRequestResponse200>> {
    return this.core.fetch('/cancel_funds_request', 'post', body);
  }

  /**
   * This call updates encryption key.
   *
   * For additional information see:
   * * [Encryption in FIO Request and FIO
   * Data](https://dev.fio.net/docs/encryption-in-fio-request-and-fio-data)
   * * [FIO Request Guide](/docs/fio-request) and
   * [FIP-39](https://github.com/fioprotocol/fips/blob/master/fip-0039.md) for more
   * information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **updcryptkey**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=updcryptkey.js)
   *
   * @summary Update Encryption Key
   */
  update_encrypt_key(body: types.UpdateEncryptKeyBodyParam): Promise<FetchResponse<200, types.UpdateEncryptKeyResponse200>> {
    return this.core.fetch('/update_encrypt_key', 'post', body);
  }

  /**
   * This call record FIO Data.
   *
   * See [FIO Data Guide](/docs/fio-data) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.reqobt**
   * * name: **recordobt**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=recordobt.js)
   *
   * @summary Record FIO Data
   */
  record_obt_data(body: types.RecordObtDataBodyParam): Promise<FetchResponse<200, types.RecordObtDataResponse200>> {
    return this.core.fetch('/record_obt_data', 'post', body);
  }

  /**
   * This action submits block producer vote. All available FIO Tokens in voting account are
   * voted to every supplied block producer.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **voteproducer**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=voteproducer.js)
   *
   * @summary Vote on Block Producers
   */
  vote_producer(body: types.VoteProducerBodyParam): Promise<FetchResponse<200, types.VoteProducerResponse200>> {
    return this.core.fetch('/vote_producer', 'post', body);
  }

  /**
   * This action proxies account's FIO Tokens to supplied proxy account for voting purposes.
   * The voting power will be allocated to block producers that are voted on by the proxy
   * account.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **voteproxy**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=voteproxy.js)
   *
   * @summary Proxy Vote
   */
  proxy_vote(body: types.ProxyVoteBodyParam): Promise<FetchResponse<200, types.ProxyVoteResponse200>> {
    return this.core.fetch('/proxy_vote', 'post', body);
  }

  /**
   * This action registers calling account as a proxy.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **regproxy**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=regproxy.js)
   *
   * @summary Register Proxy
   */
  register_proxy(body: types.RegisterProxyBodyParam): Promise<FetchResponse<200, types.RegisterProxyResponse200>> {
    return this.core.fetch('/register_proxy', 'post', body);
  }

  /**
   * This action unregisters calling account as a proxy.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **unregproxy**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=unregproxy.js)
   *
   * @summary Unregister Proxy
   */
  unregister_proxy(body: types.UnregisterProxyBodyParam): Promise<FetchResponse<200, types.UnregisterProxyResponse200>> {
    return this.core.fetch('/unregister_proxy', 'post', body);
  }

  /**
   * This action unregisters calling account as a proxy.
   *
   * For additional information see
   * [FIP-38](https://github.com/fioprotocol/fips/blob/master/fip-0038.md)
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **newfioacc**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=newfioacc.js)
   *
   *
   *
   * @summary New FIO Chain Account
   */
  new_fio_chain_account(body: types.NewFioChainAccountBodyParam): Promise<FetchResponse<200, types.NewFioChainAccountResponse200>> {
    return this.core.fetch('/new_fio_chain_account', 'post', body);
  }

  /**
   * This action adds specified permission.
   *
   * For additional information see:
   * * [FIO-specific
   * Permissions](https://dev.fio.net/docs/accounts-and-permissions#fio-specific-permissions)
   * * [FIP-40](https://github.com/fioprotocol/fips/blob/master/fip-0040.md)
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.perms**
   * * name: **addperm**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=addperm.js)
   *
   *
   *
   * @summary Add Permission
   */
  add_fio_permission(body: types.AddFioPermissionBodyParam): Promise<FetchResponse<200, types.AddFioPermissionResponse200>> {
    return this.core.fetch('/add_fio_permission', 'post', body);
  }

  /**
   * This action removes specified permission.
   *
   * For additional information see:
   * * [FIO-specific
   * Permissions](https://dev.fio.net/docs/accounts-and-permissions#fio-specific-permissions)
   * * [FIP-40](https://github.com/fioprotocol/fips/blob/master/fip-0040.md)
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.perms**
   * * name: **remperm**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=remperm.js)
   *
   *
   *
   * @summary Remove Permission
   */
  remove_fio_permission(body: types.RemoveFioPermissionBodyParam): Promise<FetchResponse<200, types.RemoveFioPermissionResponse200>> {
    return this.core.fetch('/remove_fio_permission', 'post', body);
  }

  /**
   * This action registers calling account as a block producer.
   *
   * See [Being a FIO Block Producer guide](/docs/being-a-fio-block-producer) for more
   * information.
   *
   * As of [FIP-47](https://github.com/fioprotocol/fips/blob/master/fip-0047.md), this action
   * can be called even when producer is already registered to update their information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **regproducer**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=regproducer.js)
   *
   * @summary Register Block Producer
   */
  register_producer(body: types.RegisterProducerBodyParam): Promise<FetchResponse<200, types.RegisterProducerResponse200>> {
    return this.core.fetch('/register_producer', 'post', body);
  }

  /**
   * This action unregisters calling account as a block producer.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **unregprod**
   *
   * #### SDK Sandbox Example
   * [![Stackblitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/fioprotocol/fiosdk_typescript-sandbox?file=unregprod.js)
   *
   * @summary Unregister Block Producer
   */
  unregister_producer(body: types.UnregisterProducerBodyParam): Promise<FetchResponse<200, types.UnregisterProducerResponse200>> {
    return this.core.fetch('/unregister_producer', 'post', body);
  }

  /**
   * This action only allowed to be made by the top 150 BPs and is designed to submit fee
   * ratios.
   *
   * See [Setting Fees Guide](/docs/setting-fees) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.fee**
   * * name: **setfeevote**
   *
   * @summary Submit Fee Ratios
   */
  submit_fee_ratios(body: types.SubmitFeeRatiosBodyParam): Promise<FetchResponse<200, types.SubmitFeeRatiosResponse200>> {
    return this.core.fetch('/submit_fee_ratios', 'post', body);
  }

  /**
   * This action only allowed to be made by the top 150 BPs and is designed to submit fee
   * multiplier.
   *
   * See [Setting Fees Guide](/docs/setting-fees) for more information.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.fee**
   * * name: **setfeemult**
   *
   * @summary Submit Fee Multiplier
   */
  submit_fee_multiplier(body: types.SubmitFeeMultiplierBodyParam): Promise<FetchResponse<200, types.SubmitFeeMultiplierResponse200>> {
    return this.core.fetch('/submit_fee_multiplier', 'post', body);
  }

  /**
   * This action computes fees based on block producer votes.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.fee**
   * * name: **computefees**
   *
   * @summary Compute Fees
   */
  compute_fees(): Promise<FetchResponse<200, types.ComputeFeesResponse200>> {
    return this.core.fetch('/compute_fees', 'post');
  }

  /**
   * This action is only allowed to be made by the top 150 BPs and is designed to submit
   * bundled transaction amount which should be allocated to new FIO Handle registrations.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.fee**
   * * name: **bundlevote**
   *
   * @summary Submit Bundled Transaction Count
   */
  submit_bundled_transaction(body: types.SubmitBundledTransactionBodyParam): Promise<FetchResponse<200, types.SubmitBundledTransactionResponse200>> {
    return this.core.fetch('/submit_bundled_transaction', 'post', body);
  }

  /**
   * This action pays BP reward to calling BP. It is only allowed to be made each BP once
   * every 24 hours.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **eosio**
   * * name: **bpclaim**
   *
   * @summary Claim BP Reward
   */
  claim_bp_rewards(body: types.ClaimBpRewardsBodyParam): Promise<FetchResponse<200, types.ClaimBpRewardsResponse200>> {
    return this.core.fetch('/claim_bp_rewards', 'post', body);
  }

  /**
   * This action pays all outstanding TPID rewards. Can be called by anyone.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.treasury**
   * * name: **tpidclaim**
   *
   * @summary Pay TPID Rewards
   */
  pay_tpid_rewards(body: types.PayTpidRewardsBodyParam): Promise<FetchResponse<200, types.PayTpidRewardsResponse200>> {
    return this.core.fetch('/pay_tpid_rewards', 'post', body);
  }

  /**
   * This action burns all expired domains and associated FIO Handles and its content. Can be
   * called by anyone.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **burnexpired**
   *
   * @summary Burn Expired Domains
   */
  burn_expired(): Promise<FetchResponse<200, types.BurnExpiredResponse200>> {
    return this.core.fetch('/burn_expired', 'post');
  }

  /**
   * This action burns all NFT Signatures, which were removed using the `remallnfts` action.
   * Can be called by anyone.
   *
   * > 🚧 This action has to be serialized and signed!
   * > 
   * > Please note that this action has to be be serialized and signed before it's sent to
   * the blockchain. The request object below only represents the action specific parameters
   * and action specific response. See [Write Transactions](/docs/write-transactions) Guide
   * for more information.
   *
   * #### Actions parameters
   * * account: **fio.address**
   * * name: **burnnfts**
   *
   * @summary Burn NFT Signatures
   */
  burn_nft_signatures(): Promise<FetchResponse<200, types.BurnNftSignaturesResponse200>> {
    return this.core.fetch('/burn_nft_signatures', 'post');
  }

  /**
   * > 🚧 This call must include serialized and signed transaction!
   * > 
   * > Please note that this call must include serialized and signed transaction. See [Write
   * Transaction](/docs/write-transactions) Guide for more information.
   *
   * @summary Signed and Packed Transaction
   */
  push_transaction(body: types.PushTransactionBodyParam): Promise<FetchResponse<200, types.PushTransactionResponse200>> {
    return this.core.fetch('/push_transaction', 'post', body);
  }
}

const createSDK = (() => { return new SDK(); })()
;

export default createSDK;

export type { AddBundledTransactionsBodyParam, AddBundledTransactionsResponse200, AddFioPermissionBodyParam, AddFioPermissionResponse200, AddNftBodyParam, AddNftResponse200, AddPubAddressBodyParam, AddPubAddressResponse200, BurnExpiredResponse200, BurnFioAddressBodyParam, BurnFioAddressResponse200, BurnNftSignaturesResponse200, CancelFundsRequestBodyParam, CancelFundsRequestResponse200, ClaimBpRewardsBodyParam, ClaimBpRewardsResponse200, ComputeFeesResponse200, NewFioChainAccountBodyParam, NewFioChainAccountResponse200, NewFundsRequestBodyParam, NewFundsRequestResponse200, PayTpidRewardsBodyParam, PayTpidRewardsResponse200, ProxyVoteBodyParam, ProxyVoteResponse200, PushTransactionBodyParam, PushTransactionResponse200, RecordObtDataBodyParam, RecordObtDataResponse200, RegisterFioAddressBodyParam, RegisterFioAddressResponse200, RegisterFioDomainAddressBodyParam, RegisterFioDomainAddressResponse200, RegisterFioDomainBodyParam, RegisterFioDomainResponse200, RegisterProducerBodyParam, RegisterProducerResponse200, RegisterProxyBodyParam, RegisterProxyResponse200, RemoveAllNftsBodyParam, RemoveAllNftsResponse200, RemoveAllPubAddressesBodyParam, RemoveAllPubAddressesResponse200, RemoveFioPermissionBodyParam, RemoveFioPermissionResponse200, RemoveNftBodyParam, RemoveNftResponse200, RemovePubAddressBodyParam, RemovePubAddressResponse200, RenewFioAddressBodyParam, RenewFioAddressResponse200, RenewFioDomainBodyParam, RenewFioDomainResponse200, RetireFioTokensBodyParam, RetireFioTokensResponse200, SetFioDomainPublicBodyParam, SetFioDomainPublicResponse200, StakeFioTokensBodyParam, StakeFioTokensResponse200, SubmitBundledTransactionBodyParam, SubmitBundledTransactionResponse200, SubmitFeeMultiplierBodyParam, SubmitFeeMultiplierResponse200, SubmitFeeRatiosBodyParam, SubmitFeeRatiosResponse200, TransferFioAddressBodyParam, TransferFioAddressResponse200, TransferFioDomainBodyParam, TransferFioDomainResponse200, TransferLockedTokensBodyParam, TransferLockedTokensResponse200, TransferTokensPubKeyBodyParam, TransferTokensPubKeyResponse200, UnregisterProducerBodyParam, UnregisterProducerResponse200, UnregisterProxyBodyParam, UnregisterProxyResponse200, UnstakeFioTokensBodyParam, UnstakeFioTokensResponse200, UpdateEncryptKeyBodyParam, UpdateEncryptKeyResponse200, VoteProducerBodyParam, VoteProducerResponse200, WrapFioDomainsBodyParam, WrapFioDomainsResponse200, WrapFioTokensBodyParam, WrapFioTokensResponse200 } from './types';
