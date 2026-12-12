// SPDX-License-Identifier: Apache-2.0
pragma solidity 0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

// Compile-only fixtures. No deployments or live network calls.
contract Original is ERC20 {
    uint256 public limit;
    address public reviewer;
    constructor() ERC20("Example", "EX") {}
}

contract Append is Original {
    uint256 public revision;
}

contract Reordered is ERC20 {
    address public reviewer;
    uint256 public limit;
    constructor() ERC20("Example", "EX") {}
}

contract NoStorage {
    function version() external pure returns (uint256) { return 1; }
}

contract StillNoStorage {
    function version() external pure returns (uint256) { return 2; }
}
