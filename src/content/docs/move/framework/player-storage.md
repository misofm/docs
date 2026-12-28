---
title: Player Storage
description: Store, borrow, lock, and withdraw objects in a Player.
---

Call `store` with the mutable [Player](/move/framework/player/) and an item with `key + store`. Use the item ID to check `has_item`. For temporary use, pair `borrow` with `put_back` in the same transaction. Return the matching item. Use `withdraw` for permanent removal.

A slot accepts at most eight distinct lock types. A lock blocks both borrowing and withdrawal. Check `locks` and release each lock with the corresponding authority before retrying.

## Withdraw an unlocked item

```move
public fun withdraw<Item: key + store>(player: &mut Player, item_id: ID): Item {
    let player_id = object::id(player);
    let StorageSlot<Item> { item, locks } = df::remove(player.uid_mut(), SlotKey(item_id));
    assert!(locks.is_empty(), ELocked);
    emit(ItemWithdrawnEvent<Item> { player_id, item_id });
    item.destroy()
}
```

## Move reference

### `player_storage::player_storage`

| Call | Returns |
| --- | --- |
| `store<Item: key + store>(player: &mut Player, item: Item, ctx: &mut TxContext)` | `()` |
| `withdraw<Item: key + store>(player: &mut Player, item_id: ID)` | `Item` |
| `borrow<Item: key + store>(player: &mut Player, item_id: ID): (Item, Borrow)` | `()` |
| `put_back<Item: key + store>(player: &mut Player, item: Item, borrow: Borrow)` | `()` |
| `lock<Item: key + store, Locker: drop>(player: &mut Player, item_id: ID, _: Locker)` | `Lock<Item, Locker>` |
| `unlock<Item: key + store, Locker>(player: &mut Player, item_id: ID, lock: Lock<Item, Locker>)` | `()` |
| `has_item(player: &Player, item_id: ID)` | `bool` |
| `locks<Item: key + store>(player: &Player, item_id: ID)` | `&VecSet<TypeName>` |
| `max_locks()` | `u64` |

| Event | Fields |
| --- | --- |
| `ItemStoredEvent<phantom Item>` | `player_id: ID, item_id: ID` |
| `ItemWithdrawnEvent<phantom Item>` | `player_id: ID, item_id: ID` |
| `ItemLockedEvent<phantom Item, phantom Locker>` | `player_id: ID, item_id: ID` |
| `ItemUnlockedEvent<phantom Item, phantom Locker>` | `player_id: ID, item_id: ID` |

**Abort codes**

`0` ELocked · `1` EAlreadyLocked · `2` ETooManyLocks

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x2150da3864895cf40a851413430fc70e0936d444874c1f7f2ad22ef04c3e4179/contracts) `0x2150da3864895cf40a851413430fc70e0936d444874c1f7f2ad22ef04c3e4179`
- [Testnet](https://suiscan.xyz/testnet/object/0xca5850494d7a4664e76a45f54b40b336804957a7914af0db6a5e5905df3d76cf/contracts) `0xca5850494d7a4664e76a45f54b40b336804957a7914af0db6a5e5905df3d76cf`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/player_storage/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/player_storage/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
