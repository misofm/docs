---
title: Record Access
description: Prove control of a Record for the current Sui epoch.
---

Call `new` with an owned Record to share an access object at a derived address. The function returns the Record. Keep it or transfer it to its owner in the same transaction.

For later requests, pass the Record by value to `claim` with the matching shared access object. Take the Record back from the return value. A different owner or epoch updates the claim. Repeating the claim with the same sender in the same epoch leaves it unchanged.

A transfer or destruction does not itself update the claim. Previous access can last until a new claim or the epoch boundary. Use a fresh claim for [playback](/move/framework/recording-transcode-access/) or [audience access](/move/framework/record-audience-seal/).

## Move reference

### `record_access::record_access`

| Call | Returns |
| --- | --- |
| `new(mut record: Record, ctx: &mut TxContext)` | `Record` |
| `claim(self: &mut RecordAccess, record: Record, ctx: &mut TxContext)` | `Record` |
| `release_id(self: &RecordAccess)` | `ID` |
| `edition(self: &RecordAccess)` | `u16` |
| `number(self: &RecordAccess)` | `u32` |
| `owner(self: &RecordAccess)` | `address` |
| `claimed_epoch(self: &RecordAccess)` | `u64` |
| `derive_address(record_id: ID)` | `address` |

| Event | Fields |
| --- | --- |
| `RecordAccessCreatedEvent` | `record_access_id: ID, record_id: ID, release_id: ID, edition: u16, number: u32, owner: address, claimed_epoch: u64` |
| `RecordAccessClaimedEvent` | `record_access_id: ID, record_id: ID, owner: address, claimed_epoch: u64` |

**Abort codes**

`0` EWrongRecord

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x841b587202eeb5abd0cc51effd5193950ffef185aba86a6ffef452c552ca3ee6/contracts) `0x841b587202eeb5abd0cc51effd5193950ffef185aba86a6ffef452c552ca3ee6`
- [Testnet](https://suiscan.xyz/testnet/object/0x9a5fb28cfb39e099b07e2e5f63106038f01a608085b5741fc1fdae5a8af9396c/contracts) `0x9a5fb28cfb39e099b07e2e5f63106038f01a608085b5741fc1fdae5a8af9396c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_access/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_access/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
