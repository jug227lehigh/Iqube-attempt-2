// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.22;

import { iQubeToken } from "../iQubeToken.sol";
import {ILayerZeroEndpointV2, MessagingParams, MessagingReceipt, MessagingFee, Origin} from "@layerzerolabs/lz-evm-protocol-v2/contracts/interfaces/ILayerZeroEndpointV2.sol";
import {ONFT721MsgCodec} from "@layerzerolabs/onft-evm/contracts/onft721/libs/ONFT721MsgCodec.sol";         // ONFT encoding messages (for send and recieve)

// @dev WARNING: This is for testing purposes only
contract iQubeTokenMock is iQubeToken {
    constructor(
        string memory _name,
        string memory _symbol,
        address _lzEndpoint,
        address _delegate
    ) iQubeToken(_name, _symbol, _lzEndpoint, _delegate) {}

    uint256 private _tokenIdCounter = 1; // uint256 variable as a counter


    // /// @dev Override mint function to allow minting in tests without chain ID restrictions
    // /// @param _to: Address of the recipient
    // /// @param uri: The metaQube location (URI)
    // /// @param encryptionKey: The encryption key as a string
    // function mintQube(
    //     address _to,
    //     string memory uri,
    //     string memory encryptionKey
    // ) public override {
    //     uint256 tokenId = _tokenIdCounter;
    //     _tokenIdCounter++;

    //     _safeMint(_to, tokenId);
    //     _setTokenURI(tokenId, uri);
    //     _setEncryptionKey(tokenId, encryptionKey);
    // }

    /// @dev Simulate sending a token to another address in the mock environment
    /// @param _recipient: The address of the recipient
    /// @param _tokenId: The token ID to transfer
    function mockTransferNFT(address _recipient, uint256 _tokenId) public {
        require(ownerOf(_tokenId) == msg.sender, "Not token owner");
        _transfer(msg.sender, _recipient, _tokenId);
    }

    /// @dev Override sendTo for mock behavior to bypass LayerZero interactions
    /// @param recipient: The address of the recipient
    /// @param tokenId: The token ID to transfer
    function transferNFT(address recipient, uint256 tokenId) external override {
        // Mock sending functionality for testing
        require(ownerOf(tokenId) == msg.sender, "Not token owner");
        _transfer(msg.sender, recipient, tokenId);
    }

    /// @dev Mock burn functionality for testing purposes
    /// @param _tokenId: The token ID to burn
    function mockBurn(uint256 _tokenId) public {
        require(ownerOf(_tokenId) == msg.sender, "Not token owner");
        _burn(_tokenId);
    }

    // /// @dev Override the _lzReceive function to avoid LayerZero processing during testing
    // /// @param _origin: The origin of the message
    // /// @param _guid: Globally unique identifier for the message
    // /// @param _message: The payload containing transfer information
    // function _lzReceive(
    //     Origin calldata _origin,
    //     bytes32 _guid,
    //     bytes calldata _message,
    //     address /*_executor*/, // Unused in mock implementation
    //     bytes calldata /*_extraData*/ // Unused in mock implementation
    // ) internal override {
    //     // Mock processing of received LayerZero messages for testing
    //     address toAddress = _message.sendTo().bytes32ToAddress();
    //     uint256 tokenId = _message.tokenId();

    //     _credit(toAddress, tokenId, _origin.srcEid);

    //     if (_message.isComposed()) {
    //         bytes memory composeMsg = _message.composeMsg();
    //         bytes memory payload;
    //         assembly {
    //             payload := add(composeMsg, 32)  // Skip the first 32 bytes (sender info)
    //         }

    //         (string memory uri, string memory encryptionKey) = abi.decode(payload, (string, string));
    //         _setTokenURI(tokenId, uri);
    //         _setEncryptionKey(tokenId, encryptionKey);
    //     }

    //     emit ONFTReceived(_guid, _origin.srcEid, toAddress, tokenId);
    // }
}
