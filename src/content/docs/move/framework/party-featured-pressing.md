---
title: Party Featured Pressing
description: Highlight one edition on a Party profile.
---

Pass the actual [Pressing](/move/framework/record/) to `set_featured_pressing` with the mutable Party and matching `PartyAdminCap`. Read `featured_pressing` for the optional ID. A new selection replaces the previous one. Use `clear_featured_pressing` to remove it.

Before showing a purchase button, check [sale availability](/move/framework/record-sale/). A featured edition may be sold out.

## Move reference

### `party_featured_pressing::party_featured_pressing`

| Call | Returns |
| --- | --- |
| `featured_pressing(party: &Party)` | `Option<ID>` |
| `set_featured_pressing(party: &mut Party, cap: &PartyAdminCap, pressing: &Pressing)` | `()` |
| `clear_featured_pressing(party: &mut Party, cap: &PartyAdminCap)` | `()` |

| Event | Fields |
| --- | --- |
| `PartyFeaturedPressingSetEvent` | `party_id: ID, pressing_id: ID` |
| `PartyFeaturedPressingClearedEvent` | `party_id: ID` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xba44f8391f7b31d97cf0cdce63babd9505ad06805f3e46f2ef0dc7d2b3c5c28f/contracts) `0xba44f8391f7b31d97cf0cdce63babd9505ad06805f3e46f2ef0dc7d2b3c5c28f`
- [Testnet](https://suiscan.xyz/testnet/object/0xfe12288111de5f4531e7f477b7fbfbaa4a146350861cf8b23f58ebe0da0c0f74/contracts) `0xfe12288111de5f4531e7f477b7fbfbaa4a146350861cf8b23f58ebe0da0c0f74`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_featured_pressing/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_featured_pressing/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
