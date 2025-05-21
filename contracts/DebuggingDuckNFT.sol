// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract DebuggingDuckNFT is ERC721Enumerable, Ownable {
    uint256 public tokenCounter;

    struct Sale {
        uint256 price;
        address seller;
    }

    mapping(uint256 => Sale) public tokenSales;

    constructor() ERC721("DebuggingDuckNFT", "DDNFT") Ownable (msg.sender){
        tokenCounter= 0;
    }

    function createNFT() public returns (uint256) {
        uint256 newItemId = tokenCounter;
        _safeMint(msg.sender, newItemId);
        tokenCounter += 1;
        return newItemId;
    }

    function approveContract(address contractAddress, uint256 tokenId) public {
        approve(contractAddress, tokenId);
    }

    function listForSale(uint256 tokenId, uint256 price) public {
        require(ownerOf(tokenId) == msg.sender, "You are not the owner of this token");
        require(price > 0, "Price must be greater than zero");

        tokenSales[tokenId] = Sale(price, msg.sender);
        approve(address(this), tokenId);
    }

    function buyToken(uint256 tokenId) public payable {
        Sale memory sale = tokenSales[tokenId];
        require(sale.price > 0, "This token is not for sale");
        require(msg.value >= sale.price, "Insufficient funds to buy this token");

        address seller = sale.seller;
        _transfer(seller, msg.sender, tokenId);
        payable(seller).transfer(msg.value);

        delete tokenSales[tokenId];
    }
}