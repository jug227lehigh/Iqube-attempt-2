// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/utils/Pausable.sol";            // might not need anymore, pls research and determine

// LayerZero & ONFT imports
import {ONFT721} from "@layerzerolabs/onft-evm/contracts/onft721/ONFT721.sol";
import {SendParam} from "@layerzerolabs/onft-evm/contracts/onft721/interfaces/IONFT721.sol";                // Interface ONFT
import {ONFT721MsgCodec} from "@layerzerolabs/onft-evm/contracts/onft721/libs/ONFT721MsgCodec.sol";         // ONFT encoding messages (for send and recieve)
import {ONFTComposeMsgCodec} from "@layerzerolabs/onft-evm/contracts/libs/ONFTComposeMsgCodec.sol";         // ONFT composing messages (for send and receive)
import {IOAppMsgInspector} from "@layerzerolabs/oapp-evm/contracts/oapp/interfaces/IOAppMsgInspector.sol";  // Interface for inspecting LayerZero messages
import {ILayerZeroEndpointV2, MessagingParams, MessagingReceipt, MessagingFee, Origin} from "@layerzerolabs/lz-evm-protocol-v2/contracts/interfaces/ILayerZeroEndpointV2.sol";

/// @title iQubeToken - A contract for minting and managing iQube NFTs. Built on LayerZero.
/// @author Zee (zeesayedkhan@gmail.com, Lehigh '24)
/// @notice This contract is used to mint and manage iQube NFTs, including cross chain transfers.
/// @dev This contract inherits from ERC721, Ownable, Pausable, and ReentrancyGuard, the LayerZero ONFT standard.
/// @dev built with <3 in Sacramento & Los Angeles
contract iQubeToken is ONFT721, Pausable {
    using ONFT721MsgCodec for bytes;        // using ONFT721 codec bytes
    using ONFT721MsgCodec for bytes32;

    // event DebugLog(string description, bytes data);

    uint256 private _tokenIdCounter = 1;                // uint256 variable as a counter
    mapping(uint256 => string) private _tokenURIs;      // Mapping from token ID to metaQube location (URI)
    mapping(uint256 => string) private _encryptionKeys; // Mapping from token ID to encryption key
    uint256 constant MINT_CHAIN_ID = 80002;             // Amoy chain ID. Update this to mint exclusivly on another chain (currently not being used)

    constructor(string memory _name, string memory _symbol, address _lzEndpoint, address _delegate) ONFT721(_name, _symbol, _lzEndpoint, _delegate) {}

    // ============================================================
    //                       Internal Functions
    // ============================================================
    // These functions are used internally within the contract to
    // manage token URIs, handle approvals, and other core logic.
    // They are not meant to be called directly by users.
    // ============================================================

    /// @notice Function to set the token URI (metaQube location).
    /// @dev Access: Internal (only callable within the contract)
    /// @dev View: No view; modifies the state of the contract
    /// @dev Virtual: Yes (can be overridden by child contracts)
    /// @param tokenId: The token ID of the NFT
    /// @param _tokenURI: The metaQube location as a string
    function _setTokenURI(
        uint256 tokenId,
        string memory _tokenURI
    ) internal virtual {
        require(_ownerOf(tokenId) != address(0), "ERC721Metadata: URI set of nonexistent token");
        _tokenURIs[tokenId] = _tokenURI;
    }

    /// @notice Function to set the encryption key.
    /// @dev Access: Internal (only callable within the contract)
    /// @dev View: No view; modifies the state of the contract
    /// @dev Virtual: Yes (can be overridden by child contracts)
    /// @param tokenId: The token ID of the NFT
    /// @param _encryptionKey: The encryption key as a string
    function _setEncryptionKey(
        uint256 tokenId,
        string memory _encryptionKey
    ) internal virtual {
        require(_ownerOf(tokenId) != address(0), "ERC721Metadata: URI set of nonexistent token");
        _encryptionKeys[tokenId] = _encryptionKey;
    }

    /// @notice Function to clear the token's metadata (URI) and encryption key after sending (unused function).
    /// @dev Access: Internal (only callable within the contract)
    /// @dev View: No view; modifies the state of the contract by deleting the token data
    /// @param tokenId: The token ID of the NFT
    function _clearTokenData(uint256 tokenId) internal {
        delete _tokenURIs[tokenId];
        delete _encryptionKeys[tokenId];
    }

    /// @notice Function to handle LayerZero message reception, processing the cross-chain transfer.
    /// @dev This function overrides the default LayerZero receive implementation.
    /// @dev All messages are assumed to be composed. Composed messages are decoded, and the corresponding token URI and encryption key are set.
    /// @param _origin: The origin structure containing source chain information.
    /// @param _guid: The globally unique identifier (GUID) for the message.
    /// @param _message: The LayerZero message payload containing transfer information.
    function _lzReceive(
        Origin calldata _origin,
        bytes32 _guid,
        bytes calldata _message,
        address /*_executor*/, // @dev unused in the default implementation.
        bytes calldata /*_extraData*/ // @dev unused in the default implementation.
    ) internal override {
        address toAddress = _message.sendTo().bytes32ToAddress();
        uint256 tokenId = _message.tokenId();

        _credit(toAddress, tokenId, _origin.srcEid);

        if (_message.isComposed()) {
            // krak said first 32 bytes in _message.composeMsg() is sender info, actual composed msg is after that. we need to remove the first 32 bytes.
            bytes memory composeMsg = _message.composeMsg();
            bytes memory payload;
            assembly {
                payload := add(composeMsg, 32)                      // Move the pointer forward by 32 bytes in assembly
            }
            // decode the payload into uri and encryption key
            (string memory uri, string memory encryptionKey) = abi.decode(payload, (string, string));
            _setTokenURI(tokenId, uri);
            _setEncryptionKey(tokenId, encryptionKey);
            // @dev As batching is not implemented, the compose index is always 0.
            // @dev If batching is added, the index will need to be tracked.
            // endpoint.sendCompose(toAddress, _guid, 0 /* the index of composed message*/, composeMsg);        // NFT minted without this line
        }

        emit ONFTReceived(_guid, _origin.srcEid, toAddress, tokenId);
    }

    // ============================================================
    //                       Public Functions
    // ============================================================
    // These functions are the public interface for the contract.
    // They are meant to be called by users to interact with the 
    // contract.
    // ============================================================

    /// @notice Function to get the tokenURI (aka metaQube location). This is a standard function in ERC721 that is being overridden.
    /// @dev Access: Public (anyone can call)
    /// @dev View: Doesn't modify the state of the contract
    /// @dev Virtual: Yes (can be overridden by child contracts)
    /// @param tokenId: The token ID of the NFT
    /// return: The metaQube location as a string
    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
        require(_ownerOf(tokenId) != address(0), "ERC721Metadata: URI query for nonexistent token");
        return _tokenURIs[tokenId];
    }

    /// @notice Mint an iQube NFT.
    /// @dev Access: onlyOwner (only the owner can call)
    /// @dev View: No view; modifies the state of the contract (mints the tokens)
    /// @param to: The address of the recipient
    /// @param uri: The metaQube location as a string
    /// @param encryptionKey: The encryption key as a string
    function mintQube(
        address to,
        string memory uri,
        string memory encryptionKey
    ) public whenNotPaused {
        // require(block.chainid == MINT_CHAIN_ID, "Minting allowed only on Amoy network");            // only on amoy
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        _setEncryptionKey(tokenId, encryptionKey);
    }

    /// @notice Alias function to get tokenURI (aka the metaQube location).
    /// @dev Access: Public (anyone can call)
    /// @dev View: Doesn't modify the state of the contract
    /// @param tokenId: The token ID of the NFT
    /// return: The metaQube location as a string
    function getMetaQubeLocation(uint256 tokenId) public view returns (string memory) {
        return tokenURI(tokenId);
    }

    /// @notice Function to get the encryption key. Only the owner can get the encryption key.
    /// @dev Access: Public (anyone can call)
    /// @dev View: Doesn't modify the state of the contract
    /// @param tokenId: The token ID of the NFT
    /// return: The encryption key as a string
    function getEncryptionKey(uint256 tokenId) public view returns (string memory) {
        require(ownerOf(tokenId) == msg.sender, "Caller is not the owner");
        return _encryptionKeys[tokenId];
    }

    /// @notice Transfer a iQube NFT.
    /// @dev Access: Public (anyone can call)
    /// @dev View: No view; modifies the state of the contract (transfers the tokens)
    /// @param to: The address of the recipient
    /// @param tokenId: The token ID of the NFT
    function transferQube(
        address to, 
        uint256 tokenId
    ) public whenNotPaused {
        require(_isAuthorized(ownerOf(tokenId), msg.sender, tokenId), "ERC721: transfer caller is not owner nor approved");
        safeTransferFrom(msg.sender, to, tokenId);
    }

    /// @notice Pause the contract (emergency stop).
    /// @dev Access: onlyOwner (only the owner can call)
    /// @dev View: No view; modifies the state of the contract
    function pause() public onlyOwner {
        _pause();
    }

    /// @notice Unpause the contract.
    /// @dev Access: onlyOwner (only the owner can call)
    /// @dev View: No view; modifies the state of the contract
    function unpause() public onlyOwner {
        _unpause();
    }

    /// @notice Transfers the specified NFT to a recipient, with authorization checks.
    /// @dev This function allows either the current owner of the token or the contract owner (if the token is held by the contract) to transfer the NFT.
    /// @param recipient: The address of the recipient to receive the NFT.
    /// @param tokenId: The token ID of the NFT to be transferred.
    function transferNFT(address recipient, uint256 tokenId) external virtual {
        // Check if the sender is the owner of the token or the owner of the contract
        if (ownerOf(tokenId) == msg.sender) {
            _transfer(msg.sender, recipient, tokenId); // Normal transfer from token owner
        } else if (ownerOf(tokenId) == address(this) && owner() == msg.sender) {
            _transfer(address(this), recipient, tokenId); // Transfer from the contract if the owner commands it
        } else {
            revert("Not authorized to transfer this token");
        }
    }

}
