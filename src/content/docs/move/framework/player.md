---
title: Player
description: Create a personal object for a listener’s wallet and stored items.
---

Use `derive_address` with the shared registry and owner address to look up a Player. Create it once with `new`. The registry derives its ID from the transaction sender. Return it directly to its recorded owner with `keep`.

Extensions write through `uid_mut` with a mutable Player reference. The owned object controls access. Use [Player Wallet](/move/framework/player-wallet/) for balances and [Player Storage](/move/framework/player-storage/) for individual objects.

## Move reference

### `player::player`

| Call | Returns |
| --- | --- |
| `new(registry: &mut PlayerRegistry, ctx: &mut TxContext)` | `Player` |
| `keep(self: Player)` | `()` |
| `uid_mut(self: &mut Player)` | `&mut UID` |
| `uid(self: &Player)` | `&UID` |
| `owner(self: &Player)` | `address` |
| `derive_address(registry: &PlayerRegistry, owner: address)` | `address` |

| Event | Fields |
| --- | --- |
| `PlayerCreatedEvent` | `player_id: ID, owner: address` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x0543ec61cfa7c5ec4dd689300035fa0d762798c19b38b225f2575a29651bb100/contracts) `0x0543ec61cfa7c5ec4dd689300035fa0d762798c19b38b225f2575a29651bb100`
- [Testnet](https://suiscan.xyz/testnet/object/0xf23699b579ba6ef97e98eb9808cf750a96e096dc6754ca86baec3a3d01ce33a2/contracts) `0xf23699b579ba6ef97e98eb9808cf750a96e096dc6754ca86baec3a3d01ce33a2`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/player/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/player/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
