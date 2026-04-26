# Assignment 7 - Upgradeable ERC20 Proxy

Full name: Артём Пономарёв

## Overview

This assignment demonstrates an upgradeable ERC20 token using a proxy pattern.

The token was first deployed as V1 through a proxy. Then V2 was deployed and the proxy was upgraded to point to the new implementation. Token balances remained unchanged after the upgrade, and the new `version()` function returned `V2`.

## Network

Sepolia Testnet

## Contracts

Proxy contract:
https://sepolia.etherscan.io/address/0x389435C223F7dfEFCCd939a1CfF76f29eC74df87

## V1 Interaction

Mint transaction:
https://sepolia.etherscan.io/tx/0x78168a6c01debabe70379fa53a166965677260beb6f27e8e518047ea6383d44a

Transfer transaction:
https://sepolia.etherscan.io/tx/0xad6dcec75bdbe8ed610a985a173b5480dba3b93ec69d5bea53477f3c834b7052

Owner balance after V1 interaction:
1000400 ART

Receiver balance:
100 ART

## Upgrade Result

Proxy address remained the same:
0x389435C223F7dfEFCCd939a1CfF76f29eC74df87

Version after upgrade:
V2

Total supply after upgrade:
1000500 ART
