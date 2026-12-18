---
title: Account
description: Send each multisig member a card describing the signing configuration.
---

Call `issue` with 1–10 distinct public keys, one positive weight per key, and a positive threshold no higher than the total weight. Preserve key order. The derived multisig address must equal the supplied address.

Each member receives a card recording the transaction sender and configuration. Independently verify that the account uses the expected multisig alias before relying on the card. A member can destroy their card without changing the account.

## Move reference

### `account::account`

| Call | Returns |
| --- | --- |
| `issue(multisig: address, public_keys: vector<vector<u8>>, weights: vector<u8>, threshold: u16, ctx: &mut TxContext)` | `()` |
| `destroy(card: AccountCard)` | `()` |
| `account(card: &AccountCard)` | `address` |
| `threshold(card: &AccountCard)` | `u16` |
| `public_keys(card: &AccountCard)` | `&vector<vector<u8>>` |
| `weights(card: &AccountCard)` | `&vector<u8>` |

| Event | Fields |
| --- | --- |
| `AccountCardsIssuedEvent` | `account: address, multisig: address, threshold: u16, public_keys: vector<vector<u8>>, weights: vector<u8>, card_ids: vector<ID>` |
| `AccountCardDestroyedEvent` | `card_id: ID` |

**Abort codes**

`0` EMultisigMismatch · `1` ENoMembers · `2` ETooManyMembers · `3` ELengthMismatch · `4` EZeroThreshold · `5` EZeroWeight · `6` EThresholdUnreachable · `7` EDuplicateMember · `8` EUnsupportedScheme · `9` EInvalidPublicKey

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x0f10d783e2fb8db378e189ea9e317d710b4e31932ce6e42d9ede8f839983520d/contracts) `0x0f10d783e2fb8db378e189ea9e317d710b4e31932ce6e42d9ede8f839983520d`
- [Testnet](https://suiscan.xyz/testnet/object/0x9d1e60d06aaefb3d79b47bc4db41b468a4369670acc74351797e78b2d61d2207/contracts) `0x9d1e60d06aaefb3d79b47bc4db41b468a4369670acc74351797e78b2d61d2207`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/account/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/account/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
