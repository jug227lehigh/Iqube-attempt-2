# iQubeToken Smart Contract Documentation (verison 1.1)
(pending rewrite for layerzero)
## Overview
The `iQubeToken` smart contract is an ERC721 compliant Non-Fungible Token (NFT) contract. It allows the owner to mint new NFTs, set and retrieve their metadata URIs (pointer to metaQube), and manage encryption keys associated with each token (to encrypt/decrypt blakQubes). This contract uses OpenZeppelin's ERC721 and Ownable contracts for standard functionalities and access control.



## Constructor
### `constructor(address initialOwner) ERC721("iQubeToken", "QNFT") Ownable(initialOwner)`
- **Description**: Initializes the ERC721 contract by setting the initial owner and naming the token as `iQubeToken` with the symbol `QNFT`. This can be changed to whatever we want.
- **Parameters**:
  - `initialOwner`: The address of the initial owner of the contract. This will be the deployer of the contract.

## State Variables
### `_tokenIdCounter`
- **Description**: A counter to keep track of the token IDs. Starts at 0 and increments by 1. This should ideally just start at 1 unless we want a genesis NFT.

### `_tokenURIs`
- **Description**: A mapping from token ID to IPFS hash (metaQube). Will be easy to retrieve metaQube location from just the token id.

### `_encryptionKeys`
- **Description**: A mapping from token ID to encryption key (optional). We store the encyption key in the smart contract but make it so only the owner of the minted NFT will be able to get the key. Optional because we can remove this for a more robust key-distribution-center if needed.

## Functions

### `_setTokenURI(uint256 tokenId, string memory _tokenURI)`
- **Description**: Sets the Token URI for a given token ID.
- **Parameters**:
  - `tokenId`: The ID of the token.
  - `_tokenURI`: The metaQube location (IPFS Hash or S3 storage location) associated with the token.
- **Access**: Internal. Can only be called from inside the smart contract.

### `tokenURI(uint256 tokenId) public view virtual override returns (string memory)`
- **Description**: Retrieves the Token URI associated with a given token ID.
- **Parameters**:
  - `tokenId`: The ID of the token.
- **Returns**: The metaQube location (IPFS Hash or S3 storage location) of the token.
- **Access**: Public

### `mintQube(address to, string memory uri, string memory encryptionKey) public onlyOwner`
- **Description**: Mints a new NFT and assigns it to the specified address with the given Token URI and optional encryption key.
- **Parameters**:
  - `to`: The wallet address to receive the NFT.
  - `uri`: The metaQube location (IPFS Hash or S3 storage location) for the token metadata.
  - `encryptionKey`: The encryption key associated with the token.
- **Access**: Only Owner. Only the owner of the contract can mint iQubes.

### `getMetaQubeLocation(uint256 tokenId) public view returns (string memory)`
- **Description**: Retrieves the metaQube location (IPFS Hash or S3 storage location) associated with a given token ID.
- **Parameters**:
  - `tokenId`: The ID of the token.
- **Returns**: The metaQube location (IPFS Hash or S3 storage location) of the token.
- **Access**: Public. This function is an alias for tokenURI. 

### `getEncryptionKey(uint256 tokenId) public view returns (string memory)`
- **Description**: Retrieves the encryption key associated with a given token ID. Only the owner of the token can call this function.
- **Parameters**:
  - `tokenId`: The ID of the token.
- **Returns**: The encryption key of the token.
- **Access**: Public. But requires you to be owner to actually return to you the value.

### `transferQube(address to, uint256 tokenId) public`
- **Description**: Transfers a token to a specified address.
- **Parameters**:
  - `to`: The wallet address to receive the token.
  - `tokenId`: The ID of the token to transfer.
- **Access**: Public. Must be owner of NFT to transfer.

### `pause() public`
- **Description**: Pause the contract (emergency stop).
- **Access**: Only the owner of the contract is able to call this.

### `unpause() public`
- **Description**: Unpause the contract.
- **Access**: Only the owner of the contract is able to call this.

## Imported Utilities:
### Pausable:
- **Description**: Allows the owner to pause and unpause the contract in case of emergencies.
Functions pause and unpause are added to control this behavior.

### ReentrancyGuard:
- **Description**: Prevents reentrancy attacks by using the nonReentrant modifier on state-changing functions. This is applied to mintQube and transferQube functions.

## Extra Notes:
- _ownerOf is used internally to fetch the owner without performing checks that would revert. It is used in functions like _setTokenURI where the existence of the token is managed by the internal logic of the function.
- ownerOf is used externally to provide a user-friendly interface and includes error handling to revert if the token does not exist.
- _safeMint is used instead of _mint to ensure the recipient can actually handle ERC721 and not have the NFT locked up
- _safeTransferFrom is used for pretty much the same reason.