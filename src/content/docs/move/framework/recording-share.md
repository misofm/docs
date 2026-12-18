---
title: Recording Share
description: Issue shares for a master independently of the underlying composition.
---

The recording admin calls `recording_share::issue` once with the recording and its matching `RecordingAdminCap`. The returned `Issuance` describes the work and supply. The returned `Share` holds all 100,000,000 shares at 6 decimals. Splits change holdings while the supply stays at 100,000,000,000,000 base units.

## Allocate a share to the song

For a 20% [recording revenue share](/move/framework/recording-revenue-share/), provide 20,000,000,000,000 base units from this issuance. Distribute the remaining 80% according to the master agreement. Verify the issuance with `is_issuance` before accepting holdings. Other recordings of the same song have separate issuances.

A new recording needs no coin package. To earn from a currency, register a [stake](/move/framework/royalty-pool/) in the corresponding pool.

## Move reference

### `recording_share::recording_share`

| Call | Returns |
| --- | --- |
| `supply()` | `u64` |
| `decimals()` | `u8` |
| `is_issuance(issuance: &Issuance, recording_id: ID)` | `bool` |
| `issue(recording: &mut Recording, cap: &RecordingAdminCap): (Issuance, Share)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordingSharesIssuedEvent` | `recording_id: ID, issuance_id: ID, supply: u64, decimals: u8` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x4157d9efba20a365de66b77189d8267e84d089755ac2cb5d6ccc0d701a30c57c/contracts) `0x4157d9efba20a365de66b77189d8267e84d089755ac2cb5d6ccc0d701a30c57c`
- [Testnet](https://suiscan.xyz/testnet/object/0xbae8e0b8bc20d1c7f126fd61c6e6962f76f34f51d9952ec2ffd5c2b46063f3b9/contracts) `0xbae8e0b8bc20d1c7f126fd61c6e6962f76f34f51d9952ec2ffd5c2b46063f3b9`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_share/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_share/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
