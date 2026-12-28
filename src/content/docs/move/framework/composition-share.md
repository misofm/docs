---
title: Composition Share
description: Issue a fixed supply of shares for an existing song.
---

Call `composition_share::issue` with the mutable composition and its matching `CompositionAdminCap`. You get an `Issuance` and one `Share` holding the entire supply. A second issuance for the same work fails at the derived object claim.

## Divide the supply

The issuance represents 100,000,000 shares at 6 decimals, or 100,000,000,000,000 base units. For a 65/35 split, allocate 65,000,000,000,000 units to one writer and the remaining 35,000,000,000,000 to the other. Use integer arithmetic.

Check `is_issuance` against the composition ID, then compare each holding’s issuance ID. Register the holdings in a [royalty pool](/move/framework/royalty-pool/) for each payment currency. A songwriting credit alone doesn’t allocate shares.

## Move reference

### `composition_share::composition_share`

| Call | Returns |
| --- | --- |
| `supply()` | `u64` |
| `decimals()` | `u8` |
| `is_issuance(issuance: &Issuance, composition_id: ID)` | `bool` |
| `issue(composition: &mut Composition, cap: &CompositionAdminCap): (Issuance, Share)` | `()` |

| Event | Fields |
| --- | --- |
| `CompositionSharesIssuedEvent` | `composition_id: ID, issuance_id: ID, supply: u64, decimals: u8` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x036d238f8f23c3ebac5ed43d6e70f07cea4e4337a1f667c53562e48bc49b7044/contracts) `0x036d238f8f23c3ebac5ed43d6e70f07cea4e4337a1f667c53562e48bc49b7044`
- [Testnet](https://suiscan.xyz/testnet/object/0xb937747248c52512c2b34a7308ab0ba90f08f1b9438a825572ebff29f9d89760/contracts) `0xb937747248c52512c2b34a7308ab0ba90f08f1b9438a825572ebff29f9d89760`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_share/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_share/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
